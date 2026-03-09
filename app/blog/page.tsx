import Link from "next/link";

export default function Blog() {
  const posts = [
    { id: 1, title: "My First Blog Post", slug: "first-post" },
    { id: 2, title: "Learning Next.js", slug: "learning-nextjs" },
    { id: 3, title: "Why I Love React", slug: "why-i-love-react" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">My Blog</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="border p-4 rounded hover:bg-gray-100">
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-2xl font-semibold text-blue-600 hover:underline">
                {post.title}
              </h2>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
