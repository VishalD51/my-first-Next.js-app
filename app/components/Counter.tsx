"use client"; // This makes it a Client Component!

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="border rounded-lg p-6 max-w-md">
      <h2 className="text-2xl font-bold mb-4">Interactive Counter</h2>
      <p className="text-4xl font-bold mb-4 text-blue-600">{count}</p>
      <div className="space-x-2">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Increment
        </button>
        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Decrement
        </button>
        <button
          onClick={() => setCount(0)}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
