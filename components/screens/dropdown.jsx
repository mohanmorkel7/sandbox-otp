
import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

export default function Dropdown({
  label,
  value,
  options,
  openId,
  id,
  onOpen,
  onSelect,
}) {
  const isOpen = openId === id;
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onOpen(null);
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [onOpen]);

  return (
    <div className="relative m-2" ref={ref}>
      {label && (
        <label className="block text-black text-xs font-normal">
          {label}
        </label>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          onOpen(isOpen ? null : id);
        }}
        className="w-full text-left px-3 py-1 rounded-md border border-border-grey bg-white flex items-center justify-between  text-sm"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        type="button"
      >
        <span className="text-black text-sm">{value}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M7 10L12 15L17 10H7Z" fill="black" />
        </svg>
      </button>

      {isOpen && (
        <ul
          className="absolute z-50 mt-2 w-full bg-white border border-border-grey rounded-md shadow-lg max-h-56 overflow-auto  text-sm"
          role="listbox"
        >
          {options.map((o) => (
            <li
              key={o}
              role="option"
              onClick={() => onSelect(o)}
              className="px-4 py-3 hover:bg-slate-50 cursor-pointer text-sm"
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

Dropdown.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  openId: PropTypes.string,
  id: PropTypes.string.isRequired,
  onOpen: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
};
