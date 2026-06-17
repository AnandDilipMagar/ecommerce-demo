import { useDispatch, useSelector } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../../features/wishlist/wishlistSlice";
import { addToCart, removeFromCart } from "../../features/cart/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const isInCart = cartItems.some(
    (item) => item.id === product.id
  );

  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
      console.log("Removed From Wishlist", product);
    } else {
      dispatch(addToWishlist(product));
      console.log("Added To Wishlist", product);
    }
  };

  const handleCart = () => {
    if (isInCart) {
      dispatch(removeFromCart(product.id));
      console.log("Removed From Cart");
    } else {
      dispatch(addToCart(product));
      console.log("Added To Cart");
    }
  };

  return (
    <>
      <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl shadow-2xl border border-slate-700/50 hover:border-purple-500/50 overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/30 backdrop-blur-xl">
        
        {/* Animated Background Gradient on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 via-purple-600/0 to-pink-600/0 group-hover:from-blue-600/10 group-hover:via-purple-600/10 group-hover:to-pink-600/10 transition-all duration-300 pointer-events-none"></div>

        {/* Content */}
        <div className="relative z-10 p-5">
          
          {/* Image Container */}
          <div className="relative mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-slate-700/50 to-slate-800/50 border border-slate-700/30 group-hover:border-slate-600/50 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300 pointer-events-none"></div>
            
            <img
              src={product.image}
              alt={product.title}
              className="h-52 w-full object-contain transition-transform duration-500 group-hover:scale-110 filter group-hover:brightness-110"
            />
            
            {/* Wishlist Badge */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={handleWishlist}
                className={`p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 backdrop-blur-xl shadow-lg border-2 ${
                  isWishlisted
                    ? "bg-gradient-to-br from-pink-600 to-pink-500 border-pink-400 shadow-pink-500/50"
                    : "bg-slate-800/50 border-slate-700/50 hover:border-pink-500/50 text-slate-400 hover:text-pink-300"
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill={isWishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Stock Badge */}
            <div className="absolute top-4 left-4 z-20">
              <span className="px-3 py-1.5 bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-bold rounded-full backdrop-blur-xl border border-green-400/50 shadow-lg shadow-green-500/30">
                In Stock
              </span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-white mt-4 line-clamp-2 min-h-[56px] text-base group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-purple-400 group-hover:to-pink-400 transition-all duration-300">
            {product.title}
          </h3>

          {/* Rating and Reviews */}
          <div className="flex items-center gap-2 mt-3 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? "text-yellow-400" : "text-slate-600"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-slate-400 font-semibold">(124 reviews)</span>
          </div>

          {/* Price Section */}
          <div className="mb-4">
            <p className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ₹{Math.round(product.price * 85)}
            </p>
            <p className="text-sm text-slate-500 line-through mt-1">
              ₹{Math.round(product.price * 100)}
            </p>
            <div className="inline-block mt-2 px-2 py-1 bg-red-600/20 border border-red-500/30 rounded text-xs font-bold text-red-400">
              15% OFF
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-6">
            {/* Add to Cart Button */}
            <button
              onClick={handleCart}
              className={`group/btn flex-1 relative py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 transform overflow-hidden border-2 flex items-center justify-center gap-2 ${
                isInCart
                  ? "bg-gradient-to-r from-green-600 to-green-500 border-green-400 text-white shadow-lg shadow-green-500/50 hover:shadow-xl hover:shadow-green-500/75"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 border-purple-400/50 text-white hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95"
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${
                  isInCart
                    ? "from-green-500 to-green-400"
                    : "from-purple-600 to-pink-600"
                } opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300 -z-10`}
              ></div>

              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>
                {isInCart ? "Remove" : "Add to Cart"}
              </span>
            </button>

            {/* Quick View Button */}
            <button
              className="group/btn relative px-4 py-3 rounded-xl font-bold text-sm transition-all duration-300 transform bg-slate-800/50 border-2 border-slate-700/50 text-slate-300 hover:text-white hover:border-slate-600/50 hover:scale-105 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 group-hover/btn:from-blue-600/20 group-hover/btn:to-purple-600/20 transition-all duration-300 -z-10"></div>

              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </button>
          </div>

          {/* Stock Info */}
          <div className="mt-4 pt-4 border-t border-slate-700/50">
            <p className="text-xs text-slate-400 font-semibold">
              Only <span className="text-green-400 font-bold">5</span> items left in stock
            </p>
            <div className="mt-2 h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-gradient-to-r from-green-600 to-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(139, 92, 246, 0.6);
          }
        }

        .group:hover .glow {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default ProductCard;