import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import UserTable from "../components/UserTable";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import UserForm from "../components/UserForm";
import FilterPopup from "../components/FilterPopup";
import Loader from "../components/Loader";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [showFilter, setShowFilter] = useState(false);
  const [departmentFilter, setDepartmentFilter] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await api.get("/users");

      const departments = [
        "IT",
        "HR",
        "Finance",
        "Sales",
        "Support",
      ];

      const usersWithDepartment = response.data.map((user, index) => ({
        ...user,
        department: departments[index % departments.length],
      }));

      setUsers(usersWithDepartment);

      setError("");
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

 const handleSaveUser = async (formData) => {
  try {
    if (editingUser) {
      await api.put(`/users/${editingUser.id}`, formData);

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === editingUser.id
            ? {
                ...user,
                name: `${formData.firstName} ${formData.lastName}`,
                email: formData.email,
                department: formData.department,
              }
            : user
        )
      );

      alert("✅ User updated successfully!");
    } else {
      await api.post("/users", formData);

      const newUser = {
        id: users.length + 1,
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        department: formData.department,
      };

      setUsers((prevUsers) => [newUser, ...prevUsers]);

      alert("✅ User added successfully!");
    }

    setEditingUser(null);
    setIsModalOpen(false);
  } catch (err) {
    alert("❌ Unable to save user");
  }
};

const handleEdit = (user) => {
  console.log("Edit clicked", user);

  const names = user.name.split(" ");

  setEditingUser({
    id: user.id,
    firstName: names[0],
    lastName: names.slice(1).join(" "),
    email: user.email,
    department: user.department,
  });

  setIsModalOpen(true);
};

const handleDelete = async (id) => {
  if (!window.confirm("Delete this user?")) return;

  try {
    await api.delete(`/users/${id}`);

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== id)
    );

    alert("🗑️ User deleted successfully!");
  } catch (err) {
    alert("❌ Delete failed");
  }
};

  const filteredUsers = users
    .filter((user) => {
      const text = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(text) ||
        user.email.toLowerCase().includes(text);

      const matchesDepartment =
        departmentFilter === "" ||
        user.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    })
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const indexOfLastUser = currentPage * itemsPerPage;

  const indexOfFirstUser = indexOfLastUser - itemsPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const totalPages = Math.ceil(
    filteredUsers.length / itemsPerPage
  );
    return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">

          <h2 className="text-3xl font-bold">
            User Management Dashboard
          </h2>

          <button
            onClick={() => {
              setEditingUser(null);
              setIsModalOpen(true);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
          >
            + Add User
          </button>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <div className="flex gap-3">

            <button
              onClick={() => setShowFilter(true)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
            >
              Filter
            </button>

            <button
              onClick={() =>
                setSortOrder(sortOrder === "asc" ? "desc" : "asc")
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              {sortOrder === "asc"
                ? "Sort A → Z"
                : "Sort Z → A"}
            </button>

          </div>

        </div>

        {loading && <Loader />}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <UserTable
              users={currentUsers}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              itemsPerPage={itemsPerPage}
              setItemsPerPage={setItemsPerPage}
              setCurrentPage={setCurrentPage}
            />
          </>
        )}

        <UserForm
          isOpen={isModalOpen}
          editingUser={editingUser}
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
          }}
          onSave={handleSaveUser}
        />

        <FilterPopup
          isOpen={showFilter}
          department={departmentFilter}
          setDepartment={setDepartmentFilter}
          onClose={() => setShowFilter(false)}
        />

      </div>
    </>
  );
}