// This is a Server Component (no "use client" needed!)

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function getPosts(): Promise<Post[]> {
  // This runs on the SERVER
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export default async function PostsPage() {
  // Fetch data directly in the component!
  const posts = await getPosts();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">All Posts</h1>
      <div className="grid gap-4 max-w-4xl">
        {posts.slice(0, 10).map((post) => (
          <div
            key={post.id}
            className="border rounded-lg p-6 hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2 text-blue-600">
              {post.title}
            </h2>
            <p className="text-gray-700">{post.body}</p>
            <p className="text-sm text-gray-500 mt-2">Post ID: {post.id}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
