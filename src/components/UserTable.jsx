export default function UserTable({
  users,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full border-collapse">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">First Name</th>
            <th className="p-3">Last Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Department</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => {
            const names = user.name.split(" ");

            return (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-100"
              >
                <td className="p-3">{user.id}</td>

                <td className="p-3">{names[0]}</td>

                <td className="p-3">
                  {names.slice(1).join(" ")}
                </td>

                <td className="p-3">{user.email}</td>

                <td className="p-3">{user.department}</td>

                <td className="p-3">
                  <button
                    onClick={() => onEdit(user)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(user.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}