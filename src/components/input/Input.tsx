
import React, { memo } from "react";

interface InputPropsTy {
    labelName: string;
    name: string;
    value: string;
    id: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    error?: string;
    type: string;
    suffix?: string
    disable?: boolean
}

const Input: React.FC<InputPropsTy> = ({ labelName, name, value, id, onChange, placeholder, error, type, suffix, disable = false }) => {
    return (
        <div className="w-full space-y-2">
            <label
                htmlFor={id}
                className={`block text-sm font-medium ${error ? "text-red-500" : "text-gray-700 "
                    }`}
            >
                {labelName}
            </label>

            <div
                className={`animated-border relative rounded-xl p-[2px] ${error ? "error-border" : ""
                    }`}
            >
                <div className="flex items-center rounded-[10px] bg-white">
                    <input
                        disabled={disable}
                        type={type}
                        id={id}
                        name={name}
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${id}-error` : undefined}
                        className="w-full min-w-0 rounded-l-[10px] bg-transparent
            px-4 py-3 text-sm text-black 
            placeholder:text-gray-900 outline-none"
                    />

                    {suffix && (
                        <span className="shrink-0 px-4 text-sm font-medium text-gray-600">
                            {suffix}
                        </span>
                    )}
                </div>
            </div>

            <div className="min-h-4">
                {error && (
                    <p
                        id={`${id}-error`}
                        className="text-xs leading-4 text-red-500"
                        role="alert"
                    >
                        {error}
                    </p>
                )}
            </div>
        </div>

    )

};

export default memo(Input);
