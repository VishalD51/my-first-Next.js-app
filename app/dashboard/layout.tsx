import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>
        <nav className="space-y-2">
          <Link
            href="/dashboard"
            className="block py-2 px-4 rounded hover:bg-gray-700"
          >
            🏠 Home
          </Link>
          <Link
            href="/dashboard/analytics"
            className="block py-2 px-4 rounded hover:bg-gray-700"
          >
            📊 Analytics
          </Link>
          <Link
            href="/dashboard/settings"
            className="block py-2 px-4 rounded hover:bg-gray-700"
          >
            ⚙️ Settings
          </Link>
          <Link
            href="/dashboard/profile"
            className="block py-2 px-4 rounded hover:bg-gray-700"
          >
            👤 Profile
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
