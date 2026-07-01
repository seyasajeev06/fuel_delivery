import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("No token found. Please log in.");

        const res = await fetch("http://localhost:3000/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) {
          throw new Error("Failed to load orders. Please re-login.");
        }
        const data = await res.json();
        setOrders(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === id ? { ...order, status: newStatus } : order
          )
        );
      } else {
        alert("Could not update status on server.");
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filteredOrders = orders.filter((order) =>
    order.customer.toLowerCase().includes(search.toLowerCase())
  );

  const totalOrders = orders.length;
  const deliveredOrders = orders.filter((order) => order.status === "Delivered").length;
  const pendingOrders = totalOrders - deliveredOrders;

  // Status Badge Styles
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending": return "bg-amber-100 text-amber-800 border-amber-200";
      case "Assigned": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Out For Delivery": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Delivered": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  // Fuel Type Badge Styles
  const getFuelBadgeStyle = (fuelType) => {
    switch (fuelType?.toLowerCase()) {
      case "diesel": return "bg-amber-500 text-white";
      case "petrol":
      case "e20 petrol": return "bg-emerald-600 text-white";
      case "premium": return "bg-red-600 text-white";
      default: return "bg-slate-600 text-white";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md w-full text-center border border-red-100">
          <div className="text-red-500 text-5xl mb-3">⚠️</div>
          <p className="text-red-600 font-semibold mb-4">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">
              Refuel<span className="text-red-500">Now</span> Agent
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs font-bold text-slate-500 hover:text-red-500 border border-slate-200 px-3 py-1.5 rounded-lg hover:border-red-200 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        {/* Title & Stats */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Delivery Dashboard</h2>
            <p className="text-slate-500 text-sm mt-0.5">Manage and track your active fuel delivery runs</p>
          </div>

          <div className="grid grid-cols-3 gap-3 md:w-auto w-full">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center min-w-25">
              <span className="block text-2xl font-black text-slate-900">{totalOrders}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center min-w-25">
              <span className="block text-2xl font-black text-amber-600">{pendingOrders}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Pending</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center min-w-25">
              <span className="block text-2xl font-black text-emerald-600">{deliveredOrders}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Done</span>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <input
            type="text"
            placeholder="Search by customer name..."
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/10 shadow-xs transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-3.5 top-3.5 text-slate-400 text-sm">🔍</span>
        </div>

        {/* Orders Grid */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <p className="text-slate-400 font-medium">No orders found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOrders.map((order) => (
              <div key={order._id} className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between overflow-hidden">

                {/* Card Header */}
                <div className="p-5 border-b border-slate-100 flex justify-between items-start bg-linear-to-b from-slate-50/50 to-transparent">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">ID: #{order._id.slice(-5)}</span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">{order.customer}</h3>
                  </div>
                  <div className="flex flex-col items-end space-y-1.5">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-3 text-sm flex-1">

                  {/* Fuel Breakdown & Financial Metrics Panel */}
                  <div className="flex flex-col bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase">Fuel Variant:</span>
                      <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded-md shadow-2xs ${getFuelBadgeStyle(order.fuelType || "Diesel")}`}>
                        {order.fuelType || "DIESEL ⛽"}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs pt-1 border-t border-slate-200/40">
                      <span className="text-slate-400 font-medium">Quantity Ordered:</span>
                      <span className="font-bold text-slate-800">{order.quantity || 0} Liters</span>
                    </div>

                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Rate per Liter:</span>
                      <span>₹{(order.pricePerLiter || 0).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Tax Component (GST):</span>
                      <span>+ ₹{order.gstAmount || 0}</span>
                    </div>

                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Shipping Overhead:</span>
                      <span>+ ₹{order.shippingCharge || 0}</span>
                    </div>
                  </div>

                  {/* Customer Communication Block */}
                  <div className="flex items-start space-x-2.5 pt-1">
                    <span className="text-slate-400 mt-0.5">📞</span>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block leading-none">Phone</span>
                      <a href={`tel:${order.phone}`} className="text-slate-700 font-medium hover:underline">{order.phone}</a>
                    </div>
                  </div>

                  {/* Shipping Destination Block */}
                  <div className="flex items-start space-x-2.5">
                    <span className="text-slate-400 mt-0.5">📍</span>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block leading-none">Delivery Address</span>
                      <p className="text-slate-600 font-medium mt-0.5 leading-relaxed">{order.address}</p>
                    </div>
                  </div>

                  {/* Payment Terms Block */}
                  <div className="flex items-start space-x-2.5 pt-2 border-t border-slate-100">
                    <span className="text-slate-400">💵</span>
                    <div className="w-full">
                      <span className="text-[11px] font-bold text-slate-400 uppercase block leading-none">COD Cash Collection</span>
                      <div className="flex justify-between items-baseline mt-0.5">
                        <p className="text-base font-black text-emerald-700">₹{order.amount}</p>
                        <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">COD Mode</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Dropdown */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Update Stage</label>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs font-semibold shadow-xs focus:outline-none focus:border-red-500 transition cursor-pointer text-slate-700"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Assigned">Assigned</option>
                    <option value="Out For Delivery">Out For Delivery</option>
                    <option value="Delivered">Delivered (Job Done)</option>
                  </select>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Orders;