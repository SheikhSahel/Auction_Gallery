
import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Main from "./components/Main";
import Navbar from "./components/Navbar";

function App() {
  const [products, setProducts] = useState([]);
  const [favoriteItem, setFavoriteItem] = useState([]);
  const [addSum, setAddSum] = useState(0);

  const fetchDataLoad = (data) => {
    setProducts([...products, ...data]);
  };

  const handleFavoriteItemAdd = (addItem) => {
    const isAlreadyFavorite = favoriteItem.find((item) => item.id === addItem.id);
    if (!isAlreadyFavorite) {
      const favoriteItemAdd = [...favoriteItem, addItem];
      setFavoriteItem(favoriteItemAdd);
      setAddSum(addItem.currentBidPrice + addSum);
    }
  };

  const handleRemoveFromCart = (product) => {
    const remainingCartItem = favoriteItem.filter((item) => item.id !== product.id);
    setFavoriteItem(remainingCartItem);
    setAddSum(addSum - product.currentBidPrice);
  };

  return (
    <>
      <div className="scroll-smooth">
        <Navbar cartItems={favoriteItem} handleRemoveFromCart={handleRemoveFromCart} />
        <Hero />
        <Main
          fetchDataLoad={fetchDataLoad}
          products={products}
          favoriteItem={favoriteItem}
          handleFavoriteItemAdd={handleFavoriteItemAdd}
          handleRemoveFromCart={handleRemoveFromCart}
          addSum={addSum}
        />
        <Footer />
      </div>
    </>
  );
}

export default App;
