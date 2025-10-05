import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X, Home } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
    const { cart } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/90 shadow-sm border-b border-gray-200">
            <nav className="container mx-auto flex items-center justify-between p-4">
                {/* Logo / Brand */}
                <Link
                    to="/"
                    className="flex items-center gap-2 text-2xl font-bold text-gray-800 hover:text-blue-600 transition"
                >
                    🛍️ <span>MyStore</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center gap-2 text-gray-700 hover:text-blue-600 transition ${isActive ? "text-blue-600 font-medium" : ""
                            }`
                        }
                    >
                        Home
                        <Home size={18} />
                    </NavLink>

                    <NavLink
                        to="/cart"
                        className={({ isActive }) =>
                            `relative flex items-center gap-2 text-gray-700 hover:text-blue-600 transition ${isActive ? "text-blue-600 font-medium" : ""
                            }`
                        }
                    >
                        <span>Cart</span>
                        <ShoppingCart size={18} />
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold rounded-full px-1.5 py-0.5">
                                {cart.length}
                            </span>
                        )}
                    </NavLink>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-gray-700 hover:text-blue-600 transition"
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 shadow-sm">
                    <div className="flex flex-col items-start p-4 gap-3">
                        <NavLink
                            to="/"
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `w-full flex items-center gap-2 py-2 text-gray-700 hover:text-blue-600 ${isActive ? "text-blue-600 font-semibold" : ""
                                }`
                            }
                        >
                            <Home size={18} />
                            Home
                        </NavLink>

                        <NavLink
                            to="/cart"
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `w-full flex items-center gap-2 py-2 text-gray-700 hover:text-blue-600 ${isActive ? "text-blue-600 font-semibold" : ""
                                }`
                            }
                        >
                            <ShoppingCart size={18} />
                            Cart
                            {cart.length > 0 && (
                                <span className="ml-2 bg-red-500 text-white text-xs font-semibold rounded-full px-1.5 py-0.5">
                                    {cart.length}
                                </span>
                            )}
                        </NavLink>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
