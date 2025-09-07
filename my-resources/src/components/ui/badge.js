import React from "react";

export const Badge = ({ children, className = "" }) => {
  return (
    <span className={`px-2 py-1 text-sm rounded bg-gray-200 ${className}`}>
      {children}
    </span>
  );
};
