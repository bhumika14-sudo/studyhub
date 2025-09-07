import React, { useState } from "react"

// Main Select component
export function Select({ children, value, onValueChange }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(value || "")

  const handleSelect = (val) => {
    setSelected(val)
    setOpen(false)
    onValueChange?.(val)
  }

  return (
    <div className="relative w-48">
      {React.Children.map(children, (child) =>
        React.cloneElement(child, {
          open,
          setOpen,
          selected,
          onValueChange: handleSelect,
        })
      )}
    </div>
  )
}

// Button that toggles the dropdown
export function SelectTrigger({ children, setOpen, open }) {
  return (
    <button
      type="button"
      className="w-full border rounded px-3 py-2 text-left bg-white"
      onClick={() => setOpen(!open)}
    >
      {children}
    </button>
  )
}

// Displays placeholder or selected value
export function SelectValue({ selected, placeholder }) {
  return <span>{selected || placeholder}</span>
}

// Dropdown container
export function SelectContent({ children, open }) {
  if (!open) return null
  return (
    <div className="absolute mt-1 w-full border rounded bg-white shadow">
      {children}
    </div>
  )
}

// Each option in dropdown
export function SelectItem({ children, value, onValueChange }) {
  return (
    <div
      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
      onClick={() => onValueChange(value)}
    >
      {children}
    </div>
  )
}
