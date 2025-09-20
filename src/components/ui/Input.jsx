import React from 'react'

export default function Input({ 
  label, 
  variant = 'text', 
  className = '', 
  ...props 
}) {
  const baseClasses = `
    w-full px-4 py-3 border border-gray-200 rounded-lg
    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
    transition-colors duration-200
    ${className}
  `

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-textPrimary mb-2">
          {label}
        </label>
      )}
      {variant === 'textarea' ? (
        <textarea
          className={baseClasses}
          {...props}
        />
      ) : (
        <input
          type={variant}
          className={baseClasses}
          {...props}
        />
      )}
    </div>
  )
}