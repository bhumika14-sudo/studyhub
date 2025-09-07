import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge Tailwind classes safely: cn("p-2", condition && "bg-blue-500")
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
