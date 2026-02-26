import { useEffect, useMemo, useState } from "react";
import api from "../api/axiosInstance";

const AdminUser = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedUser, setSelectedUser] = useState(null);

  /* ================= FETCH USERS ================= */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/admin/users?sort=${sort}`);
        setUsers(data.users);
      } catch (error) {
        alert("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [sort]);

  /* ================= FILTER ================= */
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const keyword = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(keyword) ||
        u.email.toLowerCase().includes(keyword)
      );
    });
  }, [users, search]);

  if (loading)
    return <p className="p-6 text-center">Loading users...</p>;

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">
          Registered Users
        </h1>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded w-full md:w-72 focus:ring-2 focus:ring-orange-400 outline-none"
        />
      </div>

      {/* ================= SORT ================= */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSort("newest")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition ${
            sort === "newest"
              ? "bg-orange-500 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Newest Users
        </button>

        <button
          onClick={() => setSort("oldest")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition ${
            sort === "oldest"
              ? "bg-orange-500 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Oldest Users
        </button>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Joined</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-gray-500"
                >
                  No users found
                </td>
              </tr>
            )}

            {filteredUsers.map((user) => (
              <tr
                key={user._id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">
                  {user.name}
                </td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  {new Date(
                    user.createdAt
                  ).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {filteredUsers.length === 0 && (
          <p className="text-center text-gray-500">
            No users found
          </p>
        )}

        {filteredUsers.map((user) => (
          <div
            key={user._id}
            className="bg-white rounded-xl shadow p-4"
          >
            <p className="font-semibold text-lg">
              {user.name}
            </p>
            <p className="text-sm text-gray-600">
              {user.email}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Joined:{" "}
              {new Date(
                user.createdAt
              ).toLocaleDateString()}
            </p>

            <button
              onClick={() => setSelectedUser(user)}
              className="mt-3 text-sm text-blue-600 hover:underline"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* ================= MODAL ================= */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 relative animate-fadeIn">
            <h2 className="text-lg font-semibold mb-4">
              User Details
            </h2>

            <div className="space-y-2 text-sm">
              <p><b>Name:</b> {selectedUser.name}</p>
              <p><b>Email:</b> {selectedUser.email}</p>
              <p>
                <b>Joined:</b>{" "}
                {new Date(
                  selectedUser.createdAt
                ).toLocaleString()}
              </p>

              {selectedUser.address ? (
                <>
                  <hr />
                  <p><b>Phone:</b> {selectedUser.address.phone}</p>
                  <p><b>Street:</b> {selectedUser.address.street}</p>
                  <p><b>City:</b> {selectedUser.address.city}</p>
                  <p><b>Pincode:</b> {selectedUser.address.pincode}</p>
                </>
              ) : (
                <p className="text-gray-500">
                  Address not added
                </p>
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUser;