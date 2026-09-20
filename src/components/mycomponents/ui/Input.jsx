import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Button from "./Button";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const Input = ({
  type = "text",
  label = "",
  placeholder = "",
  value = "",
  onChange,

  // Left-side icon
  icon: Icon,

  // Password configuration
  isPassword = false,
  showPasswordIcon: ShowPasswordIcon = Eye,
  hidePasswordIcon: HidePasswordIcon = EyeOff,

  error = "",
  className = "",
  id,
  required = false,
  disabled = false,
  readOnly = false,

  // React 19: ref is received like a normal prop
  ref,

  ...rest
}) => {
  const generatedId = useId();

  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;

  const [showPassword, setShowPassword] = useState(false);

  const inputType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : type;

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          {label}

          {required && (
            <span
              className="ml-1 text-red-500"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>
      )}

      {/* Input Wrapper */}
      <div className="relative w-full">
        {/* Left Icon */}
        {Icon && (
          <Icon
            size={20}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2",
              error ? "text-red-400" : "text-gray-400"
            )}
          />
        )}

        {/* Input */}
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
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full rounded-lg border py-2 outline-none transition",

            // Left padding
            Icon ? "pl-10" : "pl-4",
            // Right padding
            isPassword ? "pr-10" : "pr-4",
            // Border
            error ? "border-red-400" : "border-gray-300",
            // Focus
            !error && "focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
            error && "focus:border-red-500 focus:ring-2 focus:ring-red-200",
            // Disabled
            disabled && "cursor-not-allowed bg-gray-100 text-gray-500",

            className
          )}
        />

        {/* Password Toggle */}
        {isPassword && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={togglePassword}
            disabled={disabled}
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
            aria-pressed={showPassword}
            className={cn(
              "absolute right-1 top-1/2 -translate-y-1/2",
              "min-h-8 px-2",
              "text-gray-400",
              "hover:bg-transparent hover:text-gray-600",
              "focus-visible:ring-0"
            )}
          >
            {showPassword ? (
              <HidePasswordIcon size={20} />
            ) : (
              <ShowPasswordIcon size={20} />
            )}
          </Button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-sm text-red-500"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;