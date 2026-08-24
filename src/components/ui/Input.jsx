import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Small helper to join conditional class names — swap for `clsx`/`classnames`
// if that's already a dependency in your project, same behavior here.
const cn = (...classes) => classes.filter(Boolean).join(" ");

const Input = forwardRef(function Input(
  {
    type = "text",
    label = "",
    placeholder = "",
    value = "",
    onChange,
    icon: Icon,
    isPassword = false,
    showPasswordIcon: ShowPasswordIcon = Eye,
    hidePasswordIcon: HidePasswordIcon = EyeOff,
    error = "",
    className = "",
    id,
    required = false,
    disabled = false,
    readOnly = false,
    ...rest
  },
  ref
) {

  const generatedId = useId();

  const inputId = id || generatedId;

  const [showPassword, setShowPassword] = useState(false);

  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (
    <div className="w-full">
      {
      label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )
      }

      <div className="relative w-full">
        {
        Icon && (
          <Icon
            size={20}
            aria-hidden="true"
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2",
              error ? "text-red-400" : "text-gray-400"
            )}
          />
        )
        }

        <input
          {...rest}
          ref={ref}
          id={inputId}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "w-full rounded-lg border py-2 outline-none transition",
            Icon ? "pl-10" : "pl-4",
            isPassword ? "pr-10" : "pr-4",
            !error && "border-gray-300",
            error && "border-red-400",
            !error && "focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
            error && "focus:border-red-500 focus:ring-2 focus:ring-red-200",
            disabled && "cursor-not-allowed bg-gray-100 text-gray-500",
            className
          )}
        />

        {isPassword && (
          <button
            type="button"
            onClick={togglePassword}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "text-gray-400 transition",
              "hover:text-gray-600",
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            {showPassword ? <HidePasswordIcon size={20} /> : <ShowPasswordIcon size={20} />}
          </button>
        )}
      </div>

      {error && (
        <p id={`${inputId}-error`} role="alert" className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;