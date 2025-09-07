// // import { useState } from "react"
// import React from "react";

// export function Sheet({ children }) {
//   const [open, setOpen] = useState(false)
//   return (
//     <div>
//       {children.map((child) =>
//         React.cloneElement(child, { open, setOpen })
//       )}
//     </div>
//   )
// }

// export function SheetTrigger({ children, setOpen }) {
//   return (
//     <button onClick={() => setOpen(true)} className="px-3 py-2 border rounded">
//       {children}
//     </button>
//   )
// }

// export function SheetContent({ children, open, setOpen }) {
//   if (!open) return null
//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
//       <div className="bg-white w-64 h-full shadow-lg p-4">
//         <button onClick={() => setOpen(false)} className="mb-4 border rounded px-2 py-1">
//           Close
//         </button>
//         {children}
//       </div>
//     </div>
//   )
// }





import React, { useState, cloneElement } from "react";

export function Sheet({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      {children.map((child) => cloneElement(child, { open, setOpen }))}
    </div>
  );
}

export function SheetTrigger({ children, setOpen }) {
  return (
    <button onClick={() => setOpen(true)} className="px-3 py-2 border rounded">
      {children}
    </button>
  );
}

export function SheetContent({ children, open, setOpen }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="bg-white w-64 h-full shadow-lg p-4">
        <button
          onClick={() => setOpen(false)}
          className="mb-4 border rounded px-2 py-1"
        >
          Close
        </button>
        {children}
      </div>
    </div>
  );
}


