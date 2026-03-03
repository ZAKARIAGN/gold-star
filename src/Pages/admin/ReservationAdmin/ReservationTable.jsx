import React, { useContext, useEffect } from "react";
import { Context } from "../../../Context/ContextProvider";
import {
  getAllReservations,
  searchReservation,
} from "../../../Services/ReservationService";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  Calendar,
  ChevronFirst,
  ChevronLast,
  Clock,
  Eye,
  Filter,
  Hash,
  Users,
} from "lucide-react";
import Input from "../../../Components/Input";
import { updateStatus } from "../../../Services/ReservationService";

const ReservationTable = ({ view }) => {
  const { reservations, setReservations, refresh } = useContext(Context);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reservationSearched, setReservationSearched] = useState([]);
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [tri, setTri] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const statusStyles = {
    pending: "bg-yellow-500/20 text-yellow-400",
    confirmed: "bg-blue-500/20 text-blue-400",
    no_show: "bg-orange-500/20 text-orange-400",
    completed: "bg-green-500/20 text-green-400",
    canceled: "bg-red-500/20 text-red-400",
  };

  useEffect(() => {
    const fetchReservation = async () => {
      setLoading(true);
      try {
        const data = await getAllReservations(setErr);
        await new Promise((res) => setTimeout(res, 500));
        setReservations(data);
      } catch {
        toast.error(err, {
          style: {
            width: "400px",
            height: "100px",
            fontSize: "16px",
          },
        });
      } finally {
        setLoading(false);
      }
    };
    fetchReservation();
  }, [refresh, setReservations]);

  const dataSource =
    query.trim() === "" ? reservations || [] : reservationSearched || [];

  {
    /* --------------------------------------------------
                            Filter            
                -------------------------------------------------- */
  }

  const filterReservations = dataSource.filter((res) => {
    const matchStatus = !filterStatus || res.status === filterStatus;
    return matchStatus;
  });

  {
    /* --------------------------------------------------
                          Sort           
                -------------------------------------------------- */
  }

  const sortedReservations = [...filterReservations].sort((a, b) => {
    switch (tri) {
      case "date-asc":
        return new Date(a.created_at) - new Date(b.created_at);
      case "date-desc":
        return new Date(b.created_at) - new Date(a.created_at);
      default:
        return 0;
    }
  });

  {
    /* --------------------------------------------------
                            Pagination           
                  -------------------------------------------------- */
  }

  useEffect(() => {
    const totalPages = Math.ceil(reservations.length / itemsPerPage);
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [itemsPerPage, reservations.length, currentPage]);

  const totalPages = Math.ceil(sortedReservations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentReservations = sortedReservations.slice(startIndex, endIndex);

  {
    /* --------------------------------------------------
                            search          
                -------------------------------------------------- */
  }

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.trim()) {
      setReservationSearched([]);
      return;
    }

    try {
      setLoading(true);
      const data = await searchReservation(query, setErr);
      setReservationSearched(data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  /* --------------------------------------------------
                              Chnge status          
                  -------------------------------------------------- */

  const handleChangeStatus = async (e, resID) => {
    const newStatus = e.target.value;

    const updatedReservation = await updateStatus(resID, newStatus, setErr);

    setReservations((prev) =>
      prev.map((o) => (o.id === resID ? updatedReservation : o)),
    );

    toast.success("Status updated");
  };

  return (
    <div className="w-full">
      {/* Search and Filters - Responsive Stack */}
      <div className="flex flex-col lg:flex-row justify-between mb-8 gap-4 px-2">
        <div className="w-full lg:w-1/3">
          <Input
            type="text"
            placeholder="Search reference or client..."
            value={query}
            onChange={handleSearch}
            name="Search"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-3/5">
          <select
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#1d1609] text-white border border-[var(--borderColor)] rounded-xl p-3 flex-1 outline-none"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="no_show">No Show</option>
            <option value="completed">Completed</option>
            <option value="canceled">Canceled</option>
          </select>
          <select
            onChange={(e) => {
              setTri(e.target.value);
              setCurrentPage(1);
            }}
            value={tri}
            className="bg-[#1d1609] text-white border border-[var(--borderColor)] rounded-xl p-3 flex-1 outline-none"
          >
            <option value="">Sort By</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="date-desc">Date (Newest)</option>
          </select>
        </div>
      </div>

      {/* MOBILE VIEW: Card Layout (Visible on small screens) */}
      <div className="grid grid-cols-1 gap-4 md:hidden px-2">
        {currentReservations.map((res) => (
          <div
            key={res.id}
            className="bg-[#1a140a] border border-[#2f250f] rounded-2xl p-5 space-y-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[var(--titleColor)] font-bold text-lg">
                  {res.f_client_name} {res.l_client_name}
                </span>
                <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                  <Hash size={14} /> <span>{res.reservation_ref}</span>
                </div>
              </div>
              <button
                onClick={() => view(res)}
                className="p-2 bg-white/5 rounded-full text-[var(--titleColor)]"
              >
                <Eye size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#2f250f]">
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Calendar size={14} className="text-gray-500" />
                {new Date(res.reservation_date).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Clock size={14} className="text-gray-500" />
                {res.reservation_time}
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Users size={14} className="text-gray-500" />
                {res.number_of_person} Guests
              </div>
            </div>

            <div className="w-full">
              <select
                value={res.status}
                onChange={(e) => handleChangeStatus(e, res.id)}
                className={`w-full px-3 py-2 rounded-xl bg-transparent border text-sm font-bold uppercase ${statusStyles[res.status]}`}
              >
                <option class="bg-black text-yellow-400" value="pending">
                  Pending
                </option>
                <option class="bg-black text-yellow-400" value="confirmed">
                  Confirmed
                </option>
                <option class="bg-black text-yellow-400" value="no_show">
                  No show
                </option>
                <option class="bg-black text-yellow-400" value="completed">
                  Completed
                </option>
                <option class="bg-black text-yellow-400" value="canceled">
                  Canceled
                </option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW: Table Layout (Hidden on small screens) */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#2f250f]">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#2a1f0f] text-zinc-400">
            <tr>
              <th className="px-6 py-4">Reference</th>
              <th className="px-6 py-4">Date & Hour</th>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4 text-center">Pax</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="bg-[var(--sideBarBgColor)]">
            {loading ? (
              <tr>
                <td colSpan={100} className="h-64">
                  <div className="flex justify-center items-center h-full">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
                  </div>
                </td>
              </tr>
            ) : currentReservations.length == 0 ? (
              <NoDataRow />
            ) : (
              currentReservations.map((res) => (
                <tr
                  key={res.id}
                  className="border-b border-[#2f250f] hover:bg-[#261c0b] transition"
                >
                  <td className="px-6 py-5 text-white font-medium">
                    #{res.reservation_ref}
                  </td>
                  <td className="px-6 py-5 text-gray-300">
                    <div className="text-sm">
                      {new Date(res.reservation_date).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      {res.reservation_time}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[var(--titleColor)] font-semibold">
                    {res.f_client_name} {res.l_client_name}
                  </td>
                  <td className="px-6 py-5 text-center">
                    {res.number_of_person}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <select
                      value={res.status}
                      onChange={(e) => handleChangeStatus(e, res.id)}
                      className={`px-3 py-1.5 rounded-lg bg-[#1a140a] border text-xs font-bold uppercase ${statusStyles[res.status]}`}
                    >
                      <option class="bg-black text-yellow-400" value="pending">
                        Pending
                      </option>
                      <option
                        class="bg-black text-yellow-400"
                        value="confirmed"
                      >
                        Confirmed
                      </option>
                      <option class="bg-black text-yellow-400" value="no_show">
                        No show
                      </option>
                      <option
                        class="bg-black text-yellow-400"
                        value="completed"
                      >
                        Completed
                      </option>
                      <option class="bg-black text-yellow-400" value="canceled">
                        Canceled
                      </option>
                    </select>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button
                      onClick={() => view(res)}
                      className="p-2 hover:bg-[var(--titleColor)] hover:text-black rounded-full transition-all text-zinc-400"
                    >
                      <Eye size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Shared Pagination */}
      <div className="flex justify-center items-center gap-2 py-10">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="p-2 bg-[#31260F] rounded-lg disabled:opacity-30"
        >
          <ChevronFirst size={20} />
        </button>
        <span className="text-gray-400 text-sm mx-4">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="p-2 bg-[#31260F] rounded-lg disabled:opacity-30"
        >
          <ChevronLast size={20} />
        </button>
      </div>
    </div>
  );
};

const NoDataRow = () => (
  <tr>
    <td colSpan="6" className="py-20 text-center">
      <div className="flex flex-col items-center gap-2 opacity-50">
        <Filter size={40} />
        <p className="text-lg">No reservations found</p>
      </div>
    </td>
  </tr>
);

export default ReservationTable;
