import React, { useMemo, useState, type ChangeEvent, type SubmitEvent } from 'react'
import Input from '../components/input/Input'
import CalcResult from '../components/widgets/CalcResult';
import { calculateEMI } from '../utils/commonFunction';

interface FormDataTy {
    loanAmount: string;
    interestRate: string;
    tenure: string;
}

interface CalcResult {
    monltyEmi: number;
    totalInterest: number;
    totalPayment: number;

}

const EmiCal = () => {
    const [formData, setFormData] = useState<FormDataTy>({ loanAmount: "0", interestRate: "0", tenure: "0" });
    const [result, setResult] = useState<CalcResult>({ monltyEmi: 0, totalInterest: 0, totalPayment: 0 })
    const [error, setError] = useState<FormDataTy | null>(null)

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }))

        if (error && error[name as keyof object]) {
            const updatedError = { ...error };
            delete updatedError[name as keyof object];
            setError(updatedError)
        }


    }

    const validateForm = (): boolean => {
        let isvalid = true;
        const errors: any = {};
        const validateKeys = Object.keys(formData);

        for (let key of validateKeys) {
            if (!formData[key as keyof object] || formData[key as keyof object] === "0") {
                errors[key as keyof object] = "This field is required."
                isvalid = false
            }
        }

        setError(errors)

        return isvalid
    }

    const submitForm = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        const isFormValid = validateForm()
        if (isFormValid) {
            const monthlyEmi = calculateEMI({ principal: Number(formData.loanAmount), annualRate: Number(formData.interestRate), tenureYears: Number(formData.tenure) });
            const totalPayment = monthlyEmi * (Number(formData.tenure) * 12);
            const totalInterest = totalPayment - Number(formData.loanAmount)
            setResult({ monltyEmi: Number(monthlyEmi.toFixed(2)), totalInterest: Number(totalInterest.toFixed(2)), totalPayment: Number(totalPayment.toFixed(2)) })
        } else {
            setResult({ monltyEmi: 0, totalInterest: 0, totalPayment: 0 })
        }



    }


    return (
        <div className='w-[80%] md:w-[45%]'>
            <form className='flex flex-col items-center gap-y-1' onSubmit={submitForm}>
                <Input onChange={handleChange} suffix='₹' type='number' error={error?.loanAmount} id='loanAmount' name="loanAmount" value={formData.loanAmount} placeholder='Enter loan amount' labelName='Loan Amount (₹)' />
                <Input onChange={handleChange} suffix='%' type='number' error={error?.interestRate} id='interestRate' name="interestRate" value={formData.interestRate} placeholder='Enter Annual Interest Rate' labelName='Annual Interest Rate (%)' />
                <Input onChange={handleChange} type='number' error={error?.tenure} id='tenure' name="tenure" value={formData.tenure} placeholder='Enter tenure' labelName='Loan Tenure (Years)' />
                <button className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">Calculate</button>
            </form>
            <h1 className='mt-3 text-xl'>Your Emi Summary</h1>
            <div className='w-full flex items-center justify-between flex-wrap'>
                <CalcResult label='Monthly EMI' value={result.monltyEmi} highlight />
                <CalcResult label='Total Interest' value={result.totalInterest} highlight />
                <CalcResult label='Total Payment' value={result.totalPayment} highlight />
            </div>

        </div>
    )
}

export default EmiCal