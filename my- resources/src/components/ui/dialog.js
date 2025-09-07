export function Dialog({ children }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ children }) {
  return <div className="border-b pb-3 mb-4">{children}</div>
}

export function DialogTitle({ children }) {
  return <h2 className="text-xl font-semibold">{children}</h2>
}

export function DialogContent({ children }) {
  return <div className="space-y-4">{children}</div>
}
