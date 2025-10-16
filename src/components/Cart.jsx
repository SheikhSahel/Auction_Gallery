import React from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Cart = ({ cartItem, handleRemoveFromCart }) => {
  const handleToast = () => {
    toast.warn("Favorite item remove!", {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };
  return (
    <div className="space-y-4 border-b py-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center space-x-2 sm:space-x-4 flex-1 min-w-0">
          <img
            src={cartItem.image}
            alt={cartItem.title}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded object-cover flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="font-medium text-sm sm:text-base truncate">{cartItem.title}</p>
            <p className="text-xs sm:text-sm text-gray-500">
              ${cartItem.currentBidPrice} &nbsp; | &nbsp; Bids: {cartItem.bidsCount}
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            handleToast();
            handleRemoveFromCart(cartItem);
          }}
          className="cursor-pointer pb-0.5 px-2 sm:px-2.5 rounded-full hover:bg-[#e9e9ec6c] text-red-500 font-bold text-xl sm:text-2xl flex-shrink-0 transition-all"
        >
          &times;
        </button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Cart;
