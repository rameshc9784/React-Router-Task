import React from "react";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

const Cart = () => {
    const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discounted = total * 0.9;

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-600">
                <ShoppingBag size={64} className="mb-4 text-gray-400" />
                <h2 className="text-xl font-semibold">Your cart is empty</h2>
                <p className="text-gray-500 mt-2">Start shopping to add items here!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
            {/* 🛒 Cart Items Section */}
            <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
                    Your Cart
                </h2>

                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col sm:flex-row items-center justify-between gap-4 border rounded-xl p-4 shadow-sm hover:shadow-md transition-all bg-white"
                    >
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-20 w-20 object-contain"
                            />
                            <div>
                                <h3 className="font-medium text-gray-800 line-clamp-1">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
                                <div className="flex items-center gap-3 mt-2">
                                    <button
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                        onClick={() => decreaseQty(item.id)}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-gray-700 font-medium">
                                        {item.quantity}
                                    </span>
                                    <button
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                                        onClick={() => increaseQty(item.id)}
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end w-full sm:w-auto">
                            <p className="font-semibold text-gray-800 mb-2">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="flex items-center text-red-500 text-sm hover:text-red-600 transition"
                            >
                                <Trash2 size={14} className="mr-1" /> Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* 💰 Summary Section */}
            <div className="border rounded-xl p-6 bg-gray-50 shadow-sm h-fit">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Order Summary
                </h3>
                <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Discount (10%)</span>
                        <span className="text-green-600">-${(total * 0.1).toFixed(2)}</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span>${discounted.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
