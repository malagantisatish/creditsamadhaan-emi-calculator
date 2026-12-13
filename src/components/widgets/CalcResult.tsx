import { memo } from "react";

interface CalcResultPropsTy {
    label: string;
    value: number;
    highlight?: boolean;
}

const CalcResult = ({
    label,
    value,
    highlight = false,
}: CalcResultPropsTy) => {
    const formattedValue = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(value);

    return (
        <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">{label}</p>

            <h2
                className={`mt-2 font-semibold ${highlight
                    ? "text-2xl text-emerald-600"
                    : "text-xl text-slate-800"
                    }`}
            >
                {formattedValue}
            </h2>
        </div>
    );
};

export default memo(CalcResult);