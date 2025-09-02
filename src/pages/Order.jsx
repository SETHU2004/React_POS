import { useEffect, useState } from "react";
import axios from "axios";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    let res = await axios.get("http://127.0.0.1:8000/api/orders");
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://127.0.0.1:8000/api/orders/${id}`, { status });
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Orders</h2>
      <table border="1" className="w-full">
        <thead>
          <tr>
            <th>ID</th><th>Table</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.table_number}</td>
              <td>{o.status}</td>
              <td>
                <button
                  onClick={() => updateStatus(o.id, "completed")}
                  className="bg-blue-500 text-white px-2 py-1"
                >
                  Mark Completed
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
