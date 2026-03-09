export default function Profile() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">My Profile</h1>
      <div className="bg-white shadow rounded-lg p-6 max-w-2xl">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl">
            JP
          </div>
          <div>
            <h2 className="text-2xl font-bold">John Doe</h2>
            <p className="text-gray-600">Frontend Developer</p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <span className="font-semibold">Email:</span> john@example.com
          </div>
          <div>
            <span className="font-semibold">Location:</span> Ahmedabad, Gujarat
          </div>
          <div>
            <span className="font-semibold">Joined:</span> January 2024
          </div>
          <div>
            <span className="font-semibold">Bio:</span> Learning Next.js to
            build amazing web applications!
          </div>
        </div>
      </div>
    </div>
  );
}
