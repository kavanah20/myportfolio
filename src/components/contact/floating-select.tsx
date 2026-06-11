"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const fieldClass =
  "w-full rounded-xl border border-cyan-500/25 bg-transparent px-4 text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30";

const raisedLabelClass =
  "top-0 -translate-y-1/2 scale-[0.85] bg-transparent px-1.5 text-cyan-300";

const restingLabelClass = "top-1/2 -translate-y-1/2 text-cyan-200/60";

type SelectOption = {
  value: string;
  label: string;
};

type MenuPosition = {
  top: number;
  left: number;
  width: number;
};

type FloatingSelectProps = {
  id: string;
  label: string;
  options: SelectOption[];
};

export function FloatingSelect({ id, label, options }: FloatingSelectProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const selectedOption = options.find((option) => option.value === value);
  const labelRaised = open || Boolean(value);

  function updateMenuPosition() {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    setMenuPosition({
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
    });
  }

  useLayoutEffect(() => {
    if (!open) {
      setMenuPosition(null);
      return;
    }

    updateMenuPosition();

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (
        containerRef.current?.contains(target) ||
        document.getElementById(listId)?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open, listId]);

  useEffect(() => {
    if (!open) {
      setActiveIndex(-1);
    }
  }, [open]);

  function selectOption(option: SelectOption) {
    setValue(option.value);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        current < options.length - 1 ? current + 1 : 0
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        current > 0 ? current - 1 : options.length - 1
      );
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open && activeIndex >= 0) {
        selectOption(options[activeIndex]);
        return;
      }
      setOpen((current) => !current);
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const menu =
    open && menuPosition
      ? createPortal(
          <ul
            id={listId}
            role="listbox"
            aria-labelledby={id}
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
            }}
            className="fixed z-[9999] max-h-60 overflow-hidden overflow-y-auto rounded-xl border border-cyan-500/25  py-1 shadow-xl shadow-black/50"
          >
            {options.map((option, index) => {
              const isSelected = value === option.value;
              const isActive = activeIndex === index;

              return (
                <li key={option.value} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectOption(option)}
                    className={`w-full px-4 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? "bg-cyan-500/15 text-cyan-300"
                        : isActive
                          ? "bg-cyan-500/10 text-white"
                          : "text-cyan-100/90 hover:bg-cyan-500/10 hover:text-white"
                    }`}
                  >
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>,
          document.body
        )
      : null;

  return (
    <div
      ref={containerRef}
      className={`relative ${open ? "z-20" : ""}`}
    >
      <input type="hidden" name={id} value={value} required />

      <button
        ref={buttonRef}
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleKeyDown}
        className={`${fieldClass} flex items-center justify-between pr-11 text-left ${
          labelRaised ? "h-14 pb-2.5 pt-5" : "h-14 py-3.5"
        } ${open ? "border-cyan-400 ring-1 ring-cyan-400/30" : ""}`}
      >
        <span className={selectedOption ? "text-white" : "text-transparent"}>
          {selectedOption?.label ?? " "}
        </span>
      </button>

      <ChevronDown
        size={18}
        aria-hidden
        className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-cyan-400/70 transition-transform duration-200 ${
          open ? "rotate-180" : ""
        }`}
      />

      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 origin-left text-sm transition-all duration-200 ${
          labelRaised ? raisedLabelClass : restingLabelClass
        }`}
      >
        {label}
      </label>

      {menu}
    </div>
  );
}
