import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function AdminDashboard() {
  const location = useLocation();

  const tabs = [
    { path: "/admin", label: "Products", exact: true },
    { path: "/admin/orders", label: "Orders" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-ink mb-6">Admin dashboard</h1>

      <div className="flex gap-2 mb-8 border-b border-stone-200">
        {tabs.map((tab) => {
          const isActive = tab.exact
            ? location.pathname === tab.path
            : location.pathname.startsWith(tab.path);
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`text-sm px-4 py-2 border-b-2 -mb-px ${
                isActive ? "border-ink text-ink font-medium" : "border-transparent text-stone-500"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <Outlet />
    </div>
  );
}
