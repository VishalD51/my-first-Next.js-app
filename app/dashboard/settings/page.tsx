export default function Settings() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Settings</h1>
      <div className="bg-white shadow rounded-lg p-6 max-w-2xl">
        <div className="space-y-4">
          <div>
            <label className="block font-semibold mb-2">Site Name</label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2"
              placeholder="My Awesome Site"
            />
          </div>
          <div>
            <label className="block font-semibold mb-2">Email</label>
            <input
              type="email"
              className="w-full border rounded px-3 py-2"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label className="flex items-center space-x-2">
              <input type="checkbox" />
              <span>Enable email notifications</span>
            </label>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
