export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard Home</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2 text-black">Total Users</h3>
          <p className="text-3xl font-bold text-black">1,234</p>
        </div>
        <div className="bg-green-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2 text-black">Revenue</h3>
          <p className="text-3xl font-bold text-black ">₹45,678</p>
        </div>
        <div className="bg-purple-100 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2 text-black">Orders</h3>
          <p className="text-3xl font-bold text-black">567</p>
        </div>
      </div>
    </div>
  );
}
