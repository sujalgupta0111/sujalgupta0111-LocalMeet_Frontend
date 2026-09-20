import React, { forwardRef } from "react";
import clsx from "clsx";

const variantStyles = {
  primary:"bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",
  secondary:"bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300",
  outline:"border border-gray-300 bg-transparent text-gray-900 hover:bg-gray-100 active:bg-gray-200",
  danger:"bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
  ghost:"bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200",
};

const sizeStyles = {
  sm: "min-h-8 px-3 text-sm",
  md: "min-h-10 px-4 text-sm",
  lg: "min-h-12 px-6 text-base",
};

const iconSizeStyles = {
  sm: "[&>svg]:size-4",
  md: "[&>svg]:size-5",
  lg: "[&>svg]:size-5",
};

const Spinner = () => {
  return (
    <svg
      className="size-4 shrink-0 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        className="opacity-25"
      />

      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="opacity-90"
      />
    </svg>
  );
};

const Button = forwardRef(
  (
    {
      children,
      type = "button",
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      loading = false,
      loadingText,
      loadingContent = "inline",
      preserveWidth = true,
      disabled = false,
      iconOnly = false, // 👈 New prop
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const content = loading
      ? loadingText ?? children
      : children;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading}
        aria-disabled={isDisabled || undefined}
        aria-label={ariaLabel}
        className={clsx(
          // Base
          "inline-flex items-center justify-center gap-2",
          "font-medium",
          "whitespace-nowrap",
          "transition-colors duration-200",
          "select-none",

          // Shape
          iconOnly ? "rounded-full" : "rounded-lg",

          // Focus
          "focus:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-blue-500",
          "focus-visible:ring-offset-2",

          // Disabled
          "disabled:pointer-events-none",
          "disabled:cursor-not-allowed",
          "disabled:opacity-50",

          // Reduced motion
          "motion-reduce:transition-none",

          // Variant
          variantStyles[variant],

          // Size
          iconOnly
            ? "size-12 shrink-0 p-0"
            : sizeStyles[size],

          // Icon size
          iconSizeStyles[size],

          // Custom class
          className
        )}
        {...props}
      >
        {loading ? (
          <>
            <Spinner />
            {!iconOnly && (
              loadingContent === "replace" ? (
                <span>{loadingText ?? "Loading..."}</span>
              ) : (
                <span>{content}</span>
              )
            )}
          </>
        ) : (
          <>
            {leftIcon && (
              <span className="shrink-0" aria-hidden="true">
                {leftIcon}
              </span>
            )}

            {!iconOnly && <span>{children}</span>}

            {iconOnly && children}

            {rightIcon && (
              <span className="shrink-0" aria-hidden="true">
                {rightIcon}
              </span>
            )}
          </>
        )}
      </button>
    );
  }
);


Button.displayName = "Button";

export default Button;