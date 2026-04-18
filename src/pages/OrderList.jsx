import React, { useEffect, useState } from "react";
import { getOrdersByUser } from "../api/placeorder";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";

function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await getOrdersByUser();

      if (res?.success) {
        setOrders((res.data || []).slice().reverse());
      } else {
        toast.error(res?.message || "Failed to load orders");
      }
    } catch (error) {
      toast.error("Error fetching orders", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ LOADING
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h2 className="mb-6 text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 text-center relative">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-center text-red-500">No Orders Found</p>
      ) : (
        <div className="space-y-6 max-w-6xl mx-auto px-2 sm:px-4 md:px-0">
          {orders.map((order) => (
            <div
              key={order._id || order.id}
              className="bg-white rounded-xl p-4 shadow-sm"
            >
              {/* ITEMS */}
              <div className="space-y-4">
                {order.items?.map((item) => (
                  <div
                    key={item._id || item.productId}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4  last:border-none"
                  >
                    {/* LEFT (Image + Name) */}
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded object-cover"
                      />

                      <div>
                        <p className="font-semibold text-gray-800 text-sm sm:text-base">
                          {item.name}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500">
                          ₹ {item.price} × {item.quantity}
                        </p>
                      </div>
                    </div>

                    {/* PRICE */}
                    <div className="text-sm sm:text-base font-semibold text-gray-700 sm:text-center">
                      ₹ {item.price * item.quantity}
                    </div>

                    {/* STATUS */}
                    <div className="sm:text-right">
                      {(() => {
                        const status = (order.status || "").toLowerCase();

                        let color = "bg-yellow-100 text-yellow-600";
                        let message = "Your order is being processed";
                        let label = "Processing";

                        if (status.includes("delivered")) {
                          color = "bg-green-100 text-green-600";
                          message = "Your items have been delivered";
                          label = "Delivered";
                        } else if (status.includes("out")) {
                          color = "bg-purple-100 text-purple-600";
                          message = "Your order is out for delivery";
                          label = "Out for Delivery";
                        }

                        return (
                          <>
                            <span
                              className={`inline-block px-3 py-1 text-xs sm:text-sm rounded-full font-semibold ${color}`}
                            >
                              {label}
                            </span>

                            <p className="text-xs text-gray-400 mt-1">
                              {message}
                            </p>
                          </>
                        );
                      })()}
                    </div>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="flex justify-between sm:justify-end items-center mt-4 pt-3 border-t">
                <p className="text-sm text-gray-500 sm:hidden">Total:</p>
                <p className="font-bold text-gray-800 text-sm sm:text-base">
                  Total: ₹ {order.amount}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderList;
