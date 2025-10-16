import React, { useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import Product from "./Product";
import Cart from "./Cart";

const Main = ({ fetchDataLoad, products, favoriteItem, handleFavoriteItemAdd, handleRemoveFromCart, addSum }) => {
  useEffect(() => {
    fetch("products.json")
      .then((res) => res.json())
      .then((data) => fetchDataLoad(data));
  }, []);

  return (
    <div id="auctions" className="bg-[#e8eff5] p-4 sm:p-6 lg:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto pb-4 pt-8">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Active Auctions</h2>
        <p className="text-base sm:text-lg lg:text-xl font-semibold">
          Discover and bid on extraordinary items
        </p>
      </div>
      <div className="max-w-7xl mx-auto flex md:flex-row flex-col-reverse gap-4 lg:gap-6">
        {/* Left Section */}
        <div className="bg-white rounded-lg shadow-md md:w-2/3 p-2 sm:p-4 overflow-x-auto">
          <table className="w-full table-auto min-w-[500px]">
            <thead>
              <tr className="text-left text-gray-600 text-xs sm:text-sm border-b">
                <th className="p-2">Items</th>
                <th className="p-2">Current Bid</th>
                <th className="p-2 hidden sm:table-cell">Time Left</th>
                <th className="p-2 text-center">Bid Now</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <Product
                  key={product.id}
                  handleFavoriteItemAdd={handleFavoriteItemAdd}
                  product={product}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Section */}
        <div id="cart" className="md:w-1/3 h-fit bg-white rounded-lg shadow-md p-4 sm:p-6">
          <div className="flex items-center justify-center gap-2 mb-4 text-lg sm:text-xl font-semibold">
            <FaHeart size={24} className={`transition-colors text-red-500`} />
            Favorite Items
          </div>
          {favoriteItem.length >= 1 ? (
            <></>
          ) : (
            <div className="text-center text-gray-500 text-xs sm:text-sm mb-6">
              <p className="font-medium text-gray-800">No favorites yet</p>
              <p>
                Click the heart icon on any item
                <br />
                to add it to your favorites
              </p>
            </div>
          )}
          <div>
            {favoriteItem.map((cartItem) => (
              <Cart
                key={cartItem.id}
                cartItem={cartItem}
                handleRemoveFromCart={handleRemoveFromCart}
              />
            ))}
            <div className="border-t pt-4 text-xs sm:text-sm flex justify-between font-bold">
              <span className="px-2 sm:px-6">Total bids Amount</span>
              <span className="px-2 sm:px-6">
                $ {addSum >= 1 ? addSum.toFixed(2) : "00.00"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
