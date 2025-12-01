
import React from "react";
import clsx from "clsx";

export const Checkbox = React.forwardRef(function Checkbox(
    { className, checked, onChange, onCheckedChange, ...props },
    ref
) {
    return (
        <input
            ref={ref}
            type="checkbox"
            checked={checked}
            onChange={(e) => {
                onChange?.(e);
                onCheckedChange?.(e.target.checked);
            }}
            className={clsx(
                "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500",
                className
            )}
            {...props}
        />
    );
})