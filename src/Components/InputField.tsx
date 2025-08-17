import React, { useState, ChangeEvent } from 'react';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password';
  showClearButton?: boolean;
}

const sizeClasses = {
  sm: 'px-2 py-1 text-sm h-8',
  md: 'px-3 py-2 text-base h-10',
  lg: 'px-4 py-3 text-lg h-12',
};

const variantClasses = {
  filled: 'bg-gray-200 focus:bg-white border-transparent focus:border-blue-500',
  outlined: 'bg-transparent border-gray-400 focus:border-blue-500',
  ghost: 'bg-transparent border-transparent focus:border-blue-500',
};

export const InputField = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  showClearButton = false,
}: InputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === 'password';
  const displayType = isPasswordType && !showPassword ? 'password' : 'text';

  const hasError = invalid && errorMessage;
  const showHelperText = !hasError && helperText;

  const handleClear = () => {
    if (onChange) {
      onChange({
        target: { value: '' },
      } as ChangeEvent<HTMLInputElement>);
    }
  };

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  // Base input classes
  let inputClasses = `
    w-full rounded-lg transition-colors duration-200
    border focus:outline-none focus:ring-1 focus:ring-blue-500
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${hasError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
  `;

  // Add right padding for icons
  const rightPadding = isPasswordType && showClearButton ? 'pr-20' : isPasswordType || showClearButton ? 'pr-10' : '';

  inputClasses = `${inputClasses} ${rightPadding}`;

  return (
    <div className="flex flex-col space-y-1 w-full">
      {label && (
        <label htmlFor={`input-${label}`} className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={`input-${label}`}
          type={displayType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
          aria-invalid={invalid}
          aria-describedby={hasError ? `error-${label}` : showHelperText ? `helper-${label}` : undefined}
        />
        {(showClearButton || isPasswordType) && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {showClearButton && value && value.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                aria-label="Clear input"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            {isPasswordType && (
              <button
                type="button"
                onClick={handleTogglePassword}
                className={`ml-2 text-gray-500 hover:text-gray-700 transition-colors duration-200 ${showClearButton && value ? 'pr-3' : ''}`}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064-7 9.542-7 1.25 0 2.456.241 3.568.681M21 21L3 3M21 21l-9-9" />
                  </svg>
                )}
              </button>
            )}
          </div>
        )}
      </div>
      {showHelperText && (
        <p id={`helper-${label}`} className="text-xs text-gray-500 mt-1">
          {helperText}
        </p>
      )}
      {hasError && (
        <p id={`error-${label}`} className="text-xs text-red-500 mt-1">
          {errorMessage}
        </p>
      )}
    </div>
  );
};