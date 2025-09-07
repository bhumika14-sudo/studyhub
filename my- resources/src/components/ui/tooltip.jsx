import { useState, createContext, useContext } from "react"

// Optional: TooltipProvider for global state
const TooltipContext = createContext()

export function TooltipProvider({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <TooltipContext.Provider value={{ open, setOpen }}>
      {children}
    </TooltipContext.Provider>
  )
}

export function useTooltip() {
  return useContext(TooltipContext)
}

export function Tooltip({ children }) {
  return <div className="relative inline-block">{children}</div>
}

export function TooltipTrigger({ children, setOpen }) {
  return (
    <span
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="cursor-pointer"
    >
      {children}
    </span>
  )
}

export function TooltipContent({ children, open }) {
  if (!open) return null
  return (
    <div className="absolute bottom-full mb-2 bg-black text-white text-sm px-2 py-1 rounded shadow">
      {children}
    </div>
  )
}
