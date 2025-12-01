
import React from "react";

export const Card = React.forwardRef(function Card({ className, ...props }, ref) {
  return <div ref={ref} className={`rounded-2xl border border-graytwolight bg-white shadow-lg ${className || ""}`} {...props} />;
});

export const CardContent = React.forwardRef(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={`p-6 ${className || ""}`} {...props} />;
});
