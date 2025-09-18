import React, { useState } from "react";
import { Eye, EyeOff, X, Loader2 } from "lucide-react";

const sizeClasses = {
  sm: "text-sm px-2 py-1 rounded-md",
  md: "text-base px-3 py-2 rounded-lg",
  lg: "text-lg px-4 py-3 rounded-xl",
};

const variantClasses = {
  filled:
    "bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-blue-500",
  outlined:
    "border border-gray-300 dark:border-gray-700 bg-transparent focus:border-blue-500",
  ghost:
    "bg-transparent border-b border-gray-400 dark:border-gray-600 focus:border-blue-500",
};

export default function InputField({
  value = "",
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  theme = "light", // "light" | "dark"
  type = "text", // "text" | "password"
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isDark = theme === "dark";

  return (
    <div
      className={`w-full flex flex-col gap-1 ${
        isDark ? "text-gray-100" : "text-gray-900"
      }`}
    >
      {label && (
        <label
          className={`text-sm font-medium ${
            isDark ? "text-gray-300" : "text-gray-700"
          }`}
        >
          {label}
        </label>
      )}

      <div
        className={`relative flex items-center transition 
          ${sizeClasses[size]} 
          ${variantClasses[variant]} 
          ${disabled ? "opacity-50 cursor-not-allowed" : ""} 
          ${invalid ? "border-red-500 focus:border-red-500" : ""}
          ${isDark ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"}`}
      >
        <input
          type={type === "password" && !showPassword ? "password" : "text"}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`w-full bg-transparent outline-none ${
            isDark ? "placeholder-gray-400" : "placeholder-gray-500"
          }`}
        />

        {loading && (
          <Loader2
            className={`animate-spin absolute right-2 w-4 h-4 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          />
        )}

        {type === "password" && !loading && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute right-2 ${
              isDark
                ? "text-gray-400 hover:text-gray-200"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}

        {type !== "password" && !loading && value && !disabled && (
          <button
            type="button"
            onClick={() => onChange?.({ target: { value: "" } })}
            className={`absolute right-2 ${
              isDark
                ? "text-gray-400 hover:text-gray-200"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {invalid && errorMessage ? (
        <p className="text-sm text-red-500">{errorMessage}</p>
      ) : (
        helperText && (
          <p
            className={`text-sm ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
