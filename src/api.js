// src/api.js
import axios from "axios";

// 🔥 Change this URL if needed
// If you run locally:   http://localhost:8000/api
// If you run on LAN:    http://192.168.2.43:8000/api
const API_BASE_URL = "http://127.0.0.1:8000/api";

// 🛒 Products API
export const getProducts = async () => {
  const response = await axios.get(`${API_BASE_URL}/products`);
  return response.data;
};

export const addProduct = async (productData) => {
  const formData = new FormData();
  formData.append("name", productData.name);
  formData.append("price", productData.price);
  if (productData.image) {
    formData.append("image", productData.image);
  }

  const response = await axios.post(`${API_BASE_URL}/products`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const formData = new FormData();
  formData.append("name", productData.name);
  formData.append("price", productData.price);
  if (productData.image) {
    formData.append("image", productData.image);
  }

  const response = await axios.put(`http://127.0.0.1:8000/api/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`http://127.0.0.1:8000/api/products/${id}`);
  return response.data;
};

// 🧾 Orders API
export const getOrders = async () => {
  const response = await axios.get(`http://127.0.0.1:8000/api/orders`);
  return response.data;
};

export const addOrder = async (orderData) => {
  const response = await axios.post(`http://127.0.0.1:8000/api/orders`, orderData);
  return response.data;
};

export const updateOrderStatus = async (id, status) => {
  const response = await axios.put(`http://127.0.0.1:8000/api/orders/${id}`, { status });
  return response.data;
};
