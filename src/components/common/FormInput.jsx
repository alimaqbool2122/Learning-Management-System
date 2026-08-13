"use client";

import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "../svg/Icons";

const FormInput = ({
  label,
  name,
  type = "text",
  placeholder,
  register,
  errors,
  validation,
  showPasswordToggle = false,
  as = "input",
  className = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showPassword ? "text" : type;

  const error = errors?.[name]?.message;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={name} className="text-sm font-normal text-gray-900">
          {label}
        </label>
      )}

      <div className="relative">
        {as === "textarea" ? (
          <textarea
            id={name}
            placeholder={placeholder}
            className="w-full text-base px-4 py-3 text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636] resize-none"
            {...register(name, validation)}
            {...props}
          />
        ) : (
          <>
            <input
              id={name}
              type={inputType}
              placeholder={placeholder}
              className={`w-full h-11 text-base px-4 ${
                showPasswordToggle ? "pr-11" : ""
              } text-gray-500 border border-[#E9EAF0] placeholder:text-sm mt-1.5 outline-[#FF6636]`}
              {...register(name, validation)}
              {...props}
            />

            {showPasswordToggle && (
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-[56%] -translate-y-1/2 text-gray-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
              </button>
            )}
          </>
        )}
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormInput;
