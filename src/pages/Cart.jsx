import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";
import { handlePayment } from "../services/razorpay";

const Cart = () => {
    const dispatch = useDispatch();

    const cartItems = useSelector(
        (state) => state.cart.items
    );
    const totalAmount = cartItems.reduce(
        (total, item) => total + Math.round(item.price * 85),
        0
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-slate-900">
            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* Header */}
                <div className="mb-10 text-center">
                    <h1 className="flex justify-center mb-6">

                        <span className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Shopping Cart
                        </span>
                    </h1>

                    <div className="inline-flex items-center px-4 py-2 rounded-full border border-purple-500/30 bg-purple-900/20 text-purple-300 text-sm font-semibold mb-6">
                        🛒 Your Shopping Cart
                    </div>
                </div>

                {/* Total Card */}
                <div className="mb-8 bg-slate-800/40 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 shadow-xl">
                    <div className="flex justify-between items-center">
                        <h2 className="text-white text-xl font-bold">
                            Total Amount
                        </h2>

                        <span className="text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                            ₹{totalAmount}
                        </span>
                    </div>
                </div>

                {/* Empty Cart */}
                {cartItems.length === 0 ? (
                    <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700 rounded-3xl p-16 text-center">
                        <h2 className="text-3xl font-bold text-white">
                            Your Cart is Empty
                        </h2>

                        <p className="text-slate-400 mt-3">
                            Add some products to continue shopping
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-purple-500/50 rounded-3xl p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/20"
                            >
                                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                
                                    {/* Product Info */}
                                    <div className="flex items-center gap-5 flex-1">
                                        <div className="bg-white rounded-xl p-3 w-28 h-28 flex items-center justify-center">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        <div>
                                            <h2 className="text-white text-lg font-bold line-clamp-2">
                                                {item.title}
                                            </h2>

                                            <p className="mt-3 text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                                ₹{Math.round(item.price * 85)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => handlePayment(item)}
                                            className="px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-green-600 to-green-500 hover:scale-105 transition-all shadow-lg shadow-green-500/30"
                                        >
                                            Buy Now
                                        </button>

                                        <button
                                            onClick={() =>
                                                dispatch(removeFromCart(item.id))
                                            }
                                            className="px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-red-600 to-red-500 hover:scale-105 transition-all shadow-lg shadow-red-500/30"
                                        >
                                            Remove
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;