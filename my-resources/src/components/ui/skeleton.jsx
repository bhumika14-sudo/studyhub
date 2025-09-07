export function Skeleton({ className }) {
  return (
    <div className={`animate-pulse bg-gray-300 rounded ${className || "h-4 w-full"}`} />
  )
}
