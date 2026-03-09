export default function Analytics() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Analytics</h1>
      <div className="space-y-4">
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Visitor Stats</h3>
          <p>This week: 2,345 visitors</p>
          <p>Last week: 1,987 visitors</p>
          <p className="text-green-600 font-semibold mt-2">📈 +18% increase</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Top Pages</h3>
          <ul className="space-y-1">
            <li>1. Home - 1,234 views</li>
            <li>2. Products - 987 views</li>
            <li>3. About - 654 views</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
