import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";

function App() {
  return (
   <CartProvider>
       <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/product/:id" element={<ProductDetail/>} />
          <Route path="/cart" element={<Cart/>} />
        </Routes>
      </Router>
   </CartProvider>
  );
}

export default App;
