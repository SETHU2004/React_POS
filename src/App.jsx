import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProductManager from "./components/ProductManager.jsx";
import OrderManager from "./components/OrderManager.jsx";
import AddNewProduct from "./components/AddNewProduct.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="p-4">
        <nav className="flex gap-4 mb-6">
          <Link to="/products">Products</Link>
          <Link to="/add-product">Add Product</Link>
          <Link to="/orders">Orders</Link>
        </nav>
        <Routes>
          <Route path="/products" element={<ProductManager />} />
          <Route path="/add-product" element={<AddNewProduct />} />
          <Route path="/orders" element={<OrderManager />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
