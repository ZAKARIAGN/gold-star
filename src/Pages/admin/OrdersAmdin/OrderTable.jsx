import React, { useContext, useEffect, useState } from "react";
import Input from "../../../Components/Input";
import {
  getAllOrders,
  searchOrder,
  updateStatus,
} from "../../../Services/OrderService";
import { toast } from "react-toastify";
import { ChevronFirst, ChevronLast, Eye, Filter, Search } from "lucide-react";
import { Context } from "../../../Context/ContextProvider";

const OrderTable = ({ view }) => {
  const { orders, setOrders, refresh } = useContext(Context);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState({});
  const [orderSearched, setOrderSearched] = useState([]);
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [tri, setTri] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const statusStyles = {
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    confirmed: "bg-blue-500/20 text-blue-400 border-blue-500/50",
    preparing: "bg-orange-500/20 text-orange-400 border-orange-500/50",
    delivered: "bg-green-500/20 text-green-400 border-green-500/50",
    canceled: "bg-red-500/20 text-red-400 border-red-500/50",
  };

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const data = await getAllOrders(setErr);
        setOrders(data);
      } catch {
        toast.error("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [refresh]);

  const dataSource = query.trim() === "" ? orders || [] : orderSearched || [];

  const filterOrders = dataSource.filter((order) => {
    return !filterStatus || order.status === filterStatus;
  });

  const sortedOrders = [...filterOrders].sort((a, b) => {
    switch (tri) {
      case "price-asc":
        return a.total_price - b.total_price;
      case "price-desc":
        return b.total_price - a.total_price;
      case "date-asc":
        return new Date(a.date) - new Date(b.date);
      case "date-desc":
        return new Date(b.date) - new Date(a.date);
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const currentOrders = sortedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim() === "") {
      setOrderSearched([]);
      return;
    }
    try {
      const data = await searchOrder(value, setErr);
      setOrderSearched(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChangeStatus = async (e, orderID) => {
    const newStatus = e.target.value;
    const updatedOrder = await updateStatus(orderID, newStatus, setErr);
    setOrders((prev) => prev.map((o) => (o.id === orderID ? updatedOrder : o)));
    toast.success("Status updated");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[var(--titleColor)]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6 px-2">

        <div className="relative w-full md:max-w-md group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[var(--titleColor)] transition-colors">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search by reference or client..."
            value={query}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2.5 bg-[#1d1609] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--titleColor)] focus:border-transparent transition-all shadow-inner"
          />
        </div>

        <div className="flex flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-44">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-500">
              <Filter size={14} />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2.5 bg-[#1d1609] border border-gray-700 text-white text-sm rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-[var(--titleColor)] transition-all cursor-pointer"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="preparing">Preparing</option>
              <option value="delivered">Delivered</option>
              <option value="canceled">Canceled</option>
            </select>
          </div>

          <div className="relative flex-1 md:w-44">
            <select
              onChange={(e) => {
                setTri(e.target.value);
                setCurrentPage(1);
              }}
              value={tri}
              className="w-full px-4 py-2.5 bg-[#1d1609] border border-gray-700 text-white text-sm rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-[var(--titleColor)] transition-all cursor-pointer"
            >
              <option value="">Sort By</option>
              <option value="price-asc">Price: Low-High</option>
              <option value="price-desc">Price: High-Low</option>
              <option value="date-asc">Date: Oldest</option>
              <option value="date-desc">Date: Newest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-[var(--sideBarBgColor)] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#2a1f0f] text-gray-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Reference</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Client</th>
                <th className="px-6 py-4 font-semibold text-center">
                  Total Price
                </th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2f250f]">
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-[#261c0b] transition-colors group"
                  >
                    <td className="px-6 py-4 text-white font-medium">
                      {order.ref}
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-[var(--titleColor)] font-semibold">
                      {order.f_client_name} {order.l_client_name}
                    </td>
                    <td className="px-6 py-4 text-center font-mono">
                      ${order.total_price}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        <select
                          value={order.status}
                          onChange={(e) => handleChangeStatus(e, order.id)}
                          className={`px-3 py-1 rounded-full text-xs font-bold border outline-none cursor-pointer transition-all ${statusStyles[order.status]}`}
                        >
                          {Object.keys(statusStyles).map((s) => (
                            <option key={s} value={s} className="bg-black text-yellow-400">
                              {s.toUpperCase()}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => view(order)}
                        className="p-2 text-gray-400 hover:text-[var(--titleColor)] transition-colors"
                      >
                        <Eye size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <NoDataRow />
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE LIST VIEW (Cards) */}
        <div className="md:hidden divide-y divide-[#2f250f]">
          {currentOrders.length > 0 ? (
            currentOrders.map((order) => (
              <div key={order.id} className="p-4 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-500 uppercase">
                      Ref: {order.ref}
                    </p>
                    <h3 className="text-[var(--titleColor)] font-bold">
                      {order.f_client_name} {order.l_client_name}
                    </h3>
                  </div>
                  <button
                    onClick={() => view(order)}
                    className="p-2 bg-gray-800 rounded-lg text-white"
                  >
                    <Eye size={18} />
                  </button>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">
                    {new Date(order.date).toLocaleDateString()}
                  </span>
                  <span className="font-mono text-white font-bold">
                    ${order.total_price}
                  </span>
                </div>

                <select
                  value={order.status}
                  onChange={(e) => handleChangeStatus(e, order.id)}
                  className={`w-full py-2 px-3 rounded-xl text-center text-sm font-bold border outline-none ${statusStyles[order.status]}`}
                >
                  {Object.keys(statusStyles).map((s) => (
                    <option key={s} value={s} className="bg-black text-yellow-400">
                      {s.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            ))
          ) : (
            <div className="py-10 text-center text-gray-400">
              No orders found
            </div>
          )}
        </div>
      </div>

      {/* PAGINATION (Responsive) */}
      <div className="flex flex-wrap justify-center items-center gap-2 pb-10">
        <PaginationButton
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          icon={<ChevronFirst size={18} />}
        />
        <div className="flex gap-1 overflow-x-auto max-w-[200px] md:max-w-none px-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`min-w-[32px] h-8 rounded-lg text-xs font-bold transition-all ${currentPage === i + 1 ? "bg-[var(--titleColor)] text-black" : "bg-gray-800 text-gray-400"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <PaginationButton
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          icon={<ChevronLast size={18} />}
        />
      </div>
    </div>
  );
};

// Helper Components for cleaner code
const NoDataRow = () => (
  <tr>
    <td colSpan="6" className="py-20 text-center">
      <div className="flex flex-col items-center gap-2 opacity-50">
        <Filter size={40} />
        <p className="text-lg">No orders found</p>
      </div>
    </td>
  </tr>
);

const PaginationButton = ({ onClick, disabled, icon }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="p-2 rounded-lg bg-gray-800 text-white disabled:opacity-30 hover:bg-gray-700 transition-colors"
  >
    {icon}
  </button>
);

export default OrderTable;
