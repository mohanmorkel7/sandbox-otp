
import React from "react";
import clsx from "clsx";

export const Input = React.forwardRef(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={clsx(
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm",
        "placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500",
        "disabled:cursor-not-allowed disabled:bg-gray-100",
        className
      )}
      {...props}
    />
  );
});
