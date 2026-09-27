import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Bell, MapPin, ChevronDown, Settings, KeyRound, LogOut, Menu, Search, ShoppingCart, User, Check, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger,DropdownMenuContent,DropdownMenuItem, DropdownMenuSeparator,DropdownMenuLabel,} from "@/components/ui/dropdown-menu";
import { Popover,PopoverTrigger, PopoverContent,} from "@/components/ui/popover";
import { setCurrentLocation } from "@/store/slices/locationSlice";
import { logout } from "@/store/slices/authSlice";
import { clearStoredJwt } from "@/validations";
import {ThemeToggle,BrandLogo} from "@/components/icons";


// ─── Location Selector ──────────────────────────────────────────────────────
const LocationSelector = () => {
  const dispatch = useDispatch();
  const currentLocation = useSelector((state) => state.location.currentLocation);
  const recentLocations = useSelector((state) => state.location.recentLocations);

  const handleSelect = useCallback(
    (location) => {
      dispatch(setCurrentLocation(location));
    },
    [dispatch]
  );

  return (
    <Popover>
      <PopoverTrigger
        className="
          group/loc flex items-center gap-1.5
          rounded-lg px-2.5 py-1.5
          text-sm font-medium
          text-foreground/80
          transition-all duration-200
          hover:bg-accent/10 hover:text-foreground
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40
        "
        aria-label={`Current location: ${currentLocation}. Click to change.`}
      >
        <MapPin size={16} className="shrink-0 text-violet-500" />
        <span className="max-w-30 truncate sm:max-w-45">
          {currentLocation}
        </span>
        <ChevronDown
          size={14}
          className="shrink-0 text-muted-foreground transition-transform duration-200 group-data-popup-open/loc:rotate-180"
        />
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-56 p-1.5"
      >
        <p className="px-2.5 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Recent Locations
        </p>

        {recentLocations.map((location) => {
          const isActive = location === currentLocation;
          return (
            <button
              key={location}
              type="button"
              onClick={() => handleSelect(location)}
              className={`
                flex w-full items-center gap-2.5
                rounded-md px-2.5 py-2
                text-left text-sm
                transition-colors duration-150
                ${isActive
                  ? "bg-violet-50 font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-400"
                  : "text-foreground/80 hover:bg-accent/10 hover:text-foreground"
                }
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/30
              `}
            >
              <MapPin size={14} className={isActive ? "text-violet-500" : "text-muted-foreground"} />
              <span className="flex-1 truncate">{location}</span>
              {isActive && <Check size={14} className="shrink-0 text-violet-500" />}
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
};

// ─── Profile Menu ────────────────────────────────────────────────────────────
const ProfileMenu = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const initials = user?.firstName
    ? `${user.firstName[0]}${user.lastName?.[0] || ""}`.toUpperCase()
    : null;

  const handleLogout = useCallback(() => {
    clearStoredJwt();
    dispatch(logout());
    navigate("/login", { replace: true });
  }, [dispatch, navigate]);

  const handleSettings = useCallback(() => {
    // Settings page route — placeholder until route is created
    navigate("/dashboard/settings");
  }, [navigate]);

  const handleChangePassword = useCallback(() => {
    navigate("/forgot-password");
  }, [navigate]);

  const menuItems = [
    {
      label: "Settings",
      icon: Settings,
      onClick: handleSettings,
    },
    {
      label: "Change Password",
      icon: KeyRound,
      onClick: handleChangePassword,
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="
          group/avatar
          rounded-full
          transition-all duration-200
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background
          hover:ring-2 hover:ring-violet-500/20
        "
        aria-label="Profile menu"
      >
        <Avatar size="lg" className="cursor-pointer">
          <AvatarFallback className="bg-linear-to-br from-violet-100 to-indigo-100 text-violet-700 dark:from-violet-900/40 dark:to-indigo-900/40 dark:text-violet-300">
            {initials || <User size={18} />}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-52"
      >
        {user?.firstName && (
          <>
            <DropdownMenuLabel className="px-3 py-2 text-sm font-semibold text-foreground">
              {user.firstName} {user.lastName || ""}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
          </>
        )}

        {menuItems.map(({ label, icon: Icon, onClick }) => (
          <DropdownMenuItem
            key={label}
            onClick={onClick}
            className="flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm"
          >
            <Icon size={16} className="shrink-0 text-muted-foreground" />
            <span>{label}</span>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          variant="destructive"
          className="flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm"
        >
          <LogOut size={16} className="shrink-0" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ─── Header ──────────────────────────────────────────────────────────────────
export default function Header({ sidebarExpanded, onSidebarToggle }) {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (<>
  <header
  className="
    sticky top-0 z-40
    w-full
    border-b border-border/60
    bg-background/80
    backdrop-blur-xl
    supports-backdrop-filter:bg-background/60
  "
>

    <div className="
  mx-auto flex h-16 w-full max-w-[1600px]
  items-center justify-between
  gap-2 px-3 sm:gap-4 sm:px-5 lg:px-8
">
  {/* Left Section */}
  <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      className="md:hidden"
      onClick={onSidebarToggle}
      aria-label={sidebarExpanded ? "Close navigation" : "Open navigation"}
    >
      {sidebarExpanded ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
    </Button>

    <BrandLogo
      size={36}
      borderRadius="50%"
      showMargin={false}
    />

    <div
      className="hidden h-5 w-px shrink-0 bg-border/60 sm:block"
      aria-hidden="true"
    />

    <div className="min-w-0">
      <LocationSelector />
    </div>
  </div>

  {/* Right Section */}
  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
    <div className="relative hidden lg:block">
      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} aria-hidden="true" />
      <input
        type="search"
        placeholder="Search"
        aria-label="Search"
        className="h-9 w-44 rounded-lg border border-border bg-background/70 pl-9 pr-3 text-sm text-foreground outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
      />
    </div>

    <Button type="button" variant="ghost" size="icon-lg" aria-label="Shopping cart" title="Shopping cart" className="relative">
      <ShoppingCart aria-hidden="true" />
      {cartCount > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
          {cartCount}
        </span>
      )}
    </Button>

    <Button type="button" variant="ghost" size="icon-lg" aria-label="Notifications" title="Notifications">
      <Bell aria-hidden="true" />
    </Button>

    <ThemeToggle />
    <ProfileMenu />
  </div>
</div>
</header>
  </>
     );
}
