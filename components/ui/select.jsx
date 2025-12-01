import React from "react";
import clsx from "clsx";

const SelectContext = React.createContext(null);

export function Select({ value, onValueChange, children, className }) {
  const [internal, setInternal] = React.useState(value);
  const [options, setOptions] = React.useState([]);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => setInternal(value), [value]);

  const register = React.useCallback((opt) => {
    setOptions((prev) =>
      prev.find((p) => p.value === opt.value) ? prev : [...prev, opt]
    );
  }, []);

  const setValue = (v) => {
    setInternal(v);
    onValueChange?.(v);
    setOpen(false);
  };

  return (
    <SelectContext.Provider
      value={{ value: internal, setValue, options, register, open, setOpen }}
    >
      <div className={clsx("relative", className)}>{children}</div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ className, children, ...props }) {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("SelectTrigger must be used within Select");
  return (
    <div
      className={clsx(
        "rounded-lg border border-gray-300 bg-white px-3 py-2 cursor-pointer",
        className
      )}
      onClick={() => ctx.setOpen(!ctx.open)}
      {...props}
    >
      {children}
    </div>
  );
}

export function SelectValue({ placeholder }) {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("SelectValue must be used within Select");
  const current = ctx.options.find((o) => o.value === ctx.value);
  return (
    <span className={clsx("text-sm", !current && "text-gray-400")}>
      {current ? current.label : placeholder ?? "Select"}
    </span>
  );
}

export function SelectContent({ className, children }) {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("SelectContent must be used within Select");
  if (!ctx.open) return null;
  return (
    <div
      className={clsx(
        "absolute z-20 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg",
        className
      )}
    >
      <ul className="max-h-56 overflow-auto py-1">{children}</ul>
    </div>
  );
}

export function SelectItem({ value, children, className }) {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error("SelectItem must be used within Select");

  React.useEffect(
    () => ctx.register({ value, label: children }),
    [ctx, value, children]
  );

  const active = ctx.value === value;
  return (
    <li>
      <button
        type="button"
        onClick={() => ctx.setValue(value)}
        className={clsx(
          "flex w-full items-center justify-between px-3 py-2 text-left text-sm",
          active ? "bg-indigo-50 text-indigo-700" : "hover:bg-gray-50",
          className
        )}
      >
        <span>{children}</span>
        {active && <span className="text-xs text-indigo-600">✓</span>}
      </button>
    </li>
  );
}
