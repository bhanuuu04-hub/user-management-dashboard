export default function FilterPopup({
  isOpen,
  department,
  setDepartment,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-lg shadow-lg p-6 w-80">

        <h2 className="text-2xl font-bold mb-5">
          Filter Users
        </h2>

        <label className="block mb-2 font-semibold">
          Department
        </label>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full border rounded-lg p-3 mb-6"
        >
          <option value="">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
          <option value="Support">Support</option>
        </select>

        <div className="flex justify-end gap-3">

          <button
            onClick={() => {
              setDepartment("");
              onClose();
            }}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Reset
          </button>

          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Apply
          </button>

        </div>

      </div>

    </div>
  );
}