// 














import React, { useState } from "react";

export function Tabs({ children, defaultValue }) {
  const [active, setActive] = useState(defaultValue);

  return (
    <div>
      {children.map((child) =>
        child.type.displayName === "TabsList"
          ? React.cloneElement(child, { active, setActive })
          : React.cloneElement(child, { active })
      )}
    </div>
  );
}

export function TabsList({ children, active, setActive }) {
  return (
    <div className="flex border-b mb-4">
      {children.map((child) =>
        React.cloneElement(child, { active, setActive })
      )}
    </div>
  );
}
TabsList.displayName = "TabsList";

export function TabsTrigger({ children, value, active, setActive }) {
  return (
    <button
      className={`px-4 py-2 -mb-px border-b-2 ${
        active === value ? "border-blue-500 font-semibold" : "border-transparent"
      }`}
      onClick={() => setActive(value)}
    >
      {children}
    </button>
  );
}
TabsTrigger.displayName = "TabsTrigger";

export function TabsContent({ children, value, active }) {
  if (active !== value) return null;
  return <div>{children}</div>;
}
TabsContent.displayName = "TabsContent";
