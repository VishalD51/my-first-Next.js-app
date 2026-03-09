export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // The slug from URL is available in params
  const resolvedParams = await params;
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">
          Blog Post: {resolvedParams.slug}
        </h1>
        <p className="text-gray-600 mb-4">
          This is the content for: {resolvedParams.slug}
        </p>
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-2">
            Understanding Dynamic Routes
          </h2>
          <p>
            The slug "{resolvedParams.slug}" was captured from the URL and
            passed to this component. This same page template works for ANY blog
            post URL!
          </p>
        </div>
      </div>
    </main>
  );
}
