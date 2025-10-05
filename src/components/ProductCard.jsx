import React from "react";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Trash2 } from "lucide-react";

const ProductCard = ({ product }) => {
    const { cart, addToCart } = useCart();
    const isInCart = cart.some((item) => item.id === product.id);

    return (
        <div className="group relative flex flex-col border border-gray-200 rounded-2xl p-4 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            {/* Product Image */}
            <div className="relative flex justify-center items-center h-48 mb-4">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Product Info */}
            <div className="flex-1 flex flex-col">
                <h3 className="font-semibold text-gray-800 text-sm md:text-base mb-2 line-clamp-2">
                    {product.title}
                </h3>
                <p className="text-blue-600 font-semibold text-lg mb-1">
                    ${product.price.toFixed(2)}
                </p>
                <p className="text-gray-500 text-xs mb-4 line-clamp-2">
                    {product.description}
                </p>

                {/* Add / Remove Button */}
                <button
                    onClick={() => addToCart(product)}
                    className={`mt-auto flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-medium transition-all duration-300 cursor-pointer
            ${isInCart
                            ? "bg-red-500 hover:bg-red-600 text-white"
                            : "bg-blue-600 hover:bg-blue-700 text-white"
                        }`}
                >
                    {isInCart ? (
                        <>
                            <Trash2 size={16} /> Remove from Cart
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={16} /> Add to Cart
                        </>
                    )}
                </button>
            </div>

            {/* Hover Accent Border */}
            <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-blue-500 transition-all duration-300 pointer-events-none"></div>
        </div>
    );
};

export default ProductCard;
