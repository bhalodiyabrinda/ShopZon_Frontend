import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./components/Login";
import Footer from "./components/Footer";
import HomePage from "./pages/Home";
import AllProducts from "./pages/AllProducts";
import UserNavbar from "./components/Navbar";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/AddToCart";
import SelectAddress from "./pages/SelectAddress";
import Payment from "./pages/Payment";
import OrderList from "./pages/OrderList";
import WishList from "./pages/WishList";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" reverseOrder={false} />

      <ScrollToTop />
      <UserNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/all-product" element={<AllProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/address" element={<SelectAddress />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/order-list" element={<OrderList />} />
        <Route path="/wish-list" element={<WishList />} />
      </Routes>

      <div id="footer">
        <Footer />
      </div>
    </BrowserRouter>
  );
}
export default App;

//Poppins fount how to used in react
//search in baunsh
