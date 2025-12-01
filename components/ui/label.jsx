
import React from "react";
import clsx from "clsx";

export const Label = React.forwardRef(function Label({ className, ...props }, ref) {
    return (
        <label
            ref={ref}
            className={clsx("text-sm font-medium text-gray-700", className)}
            {...props}
        />
    );
})