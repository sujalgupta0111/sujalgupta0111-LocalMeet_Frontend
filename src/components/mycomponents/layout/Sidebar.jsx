import { Home, ShoppingBag, User, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { clearStoredJwt } from "@/validations";


const menuItems = [
  { icon: Home, label: "Home" },
  { icon: ShoppingBag, label: "Products" },
  { icon: User, label: "Profile" },
  { icon: Settings, label: "Settings" },
  { icon: LogOut, label: "Logout" },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleMenuClick = (label) => {
    if (label !== "Logout") {
      return;
    }

    clearStoredJwt();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className="
        group
        fixed left-0 top-0
        h-screen
        w-20 hover:w-64
        bg-slate-900
        text-white
        transition-all
        duration-300
        overflow-hidden
        shadow-xl
      "
    >
      {/* Logo */}
      <div className="flex h-20 items-center justify-center border-b border-slate-700">
        <span className="text-2xl font-bold">🛒</span>

        <span
          className="
            ml-3
            whitespace-nowrap
            opacity-0
            -translate-x-5
            group-hover:opacity-100
            group-hover:translate-x-0
            transition-all
            duration-300
            font-semibold
          "
        >
          ShopKart
        </span>
      </div>

      {/* Menu */}
      <nav className="mt-6">
        {menuItems.map(({ icon: Icon, label }) => (
          <button
            key={label}
            type="button"
            onClick={() => handleMenuClick(label)}
            className="
              flex
              w-full
              items-center
              gap-4
              px-6
              py-4
              hover:bg-slate-800
              transition-colors
            "
          >
            <Icon size={24} />

            <span
              className="
                whitespace-nowrap
                opacity-0
                -translate-x-5
                group-hover:opacity-100
                group-hover:translate-x-0
                transition-all
                duration-300
              "
            >
              {label}
            </span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;