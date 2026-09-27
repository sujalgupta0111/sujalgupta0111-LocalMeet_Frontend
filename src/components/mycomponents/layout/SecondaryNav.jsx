import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Overview", to: "/dashboard", end: true },
  { label: "Reports", to: "/dashboard/posts" },
  { label: "Statistics", to: "/dashboard/shop" },
  { label: "Activity", to: "/dashboard/vartalap" },
  { label: "Settings", to: "/dashboard/settings" },
];

export default function SecondaryNav() {
  return (
    <nav className="border-b border-border/60 bg-background/80" aria-label="Secondary navigation">
      <div className="overflow-x-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex min-w-max items-center gap-1 px-4 sm:px-6 lg:px-8">
          {tabs.map((tab) => (
            <NavLink
              key={tab.label}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  "relative flex h-12 items-center px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40",
                  isActive
                    ? "text-violet-700 dark:text-violet-300"
                    : "text-muted-foreground hover:text-foreground"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {tab.label}
                  {isActive && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-violet-600" />}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
