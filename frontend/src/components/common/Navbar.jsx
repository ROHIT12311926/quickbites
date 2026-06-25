import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import Logo from "./Logo";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/">
          <Logo />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium text-gray-600 md:flex">
          <Link to="/restaurants" className="hover:text-brand-500">Restaurants</Link>
          <Link to="/mood" className="hover:text-brand-500">Mood Mode</Link>
          <Link to="/recommend" className="hover:text-brand-500">AI Picks</Link>
          <Link to="/group-order" className="hover:text-brand-500">Group Order</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-gray-700 hover:text-brand-500">
            <ShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {!user ? (
            <Link
              to="/login"
              className="rounded-full bg-brand-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Login
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              {user.role === "owner" && (
                <Link to="/owner/dashboard" className="text-gray-700 hover:text-brand-500" title="Owner Dashboard">
                  <LayoutDashboard size={20} />
                </Link>
              )}
              {user.role === "admin" && (
                <Link to="/admin/dashboard" className="text-gray-700 hover:text-brand-500" title="Admin Dashboard">
                  <LayoutDashboard size={20} />
                </Link>
              )}
              <Link to="/orders" className="hidden text-sm font-medium text-gray-600 hover:text-brand-500 sm:inline">
                Orders
              </Link>
              <Link to="/profile" className="flex items-center gap-1 text-gray-700 hover:text-brand-500">
                <User size={20} />
                <span className="hidden text-sm font-medium sm:inline">{user.name?.split(" ")[0]}</span>
              </Link>
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-500" title="Logout">
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
