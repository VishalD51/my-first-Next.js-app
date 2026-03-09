import Counter from "../components/Counter";

// This is a Server Component (default)
async function getServerTime() {
  // This runs on the server
  return new Date().toLocaleString();
}

export default async function DemoPage() {
  const serverTime = await getServerTime();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">
        Server vs Client Components Demo
      </h1>

      {/* Server-rendered content */}
      <div className="mb-8 p-6 bg-green-100 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Server Component</h2>
        <p>This page was rendered on the server at:</p>
        <p className="text-xl font-mono">{serverTime}</p>
        <p className="text-sm text-gray-600 mt-2">
          Refresh the page - this time will update!
        </p>
      </div>

      {/* Client component */}
      <div className="mb-8">
        <Counter />
      </div>

      <div className="p-6 bg-blue-100 rounded-lg">
        <h3 className="font-bold mb-2">Key Differences:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Server Component: Rendered once on server, shows server time</li>
          <li>Client Component: Interactive, uses useState, runs in browser</li>
          <li>Both can exist on the same page!</li>
        </ul>
      </div>
    </main>
  );
}
