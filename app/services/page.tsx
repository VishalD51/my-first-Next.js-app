export default function Services() {
  const services = [
    "Web Development",
    "React Applications",
    "Next.js Projects",
    "UI/UX Design",
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">My Services</h1>
      <ul className="space-y-3">
        {services.map((service, index) => (
          <li key={index} className="text-xl">
            ✓ {service}
          </li>
        ))}
      </ul>
    </main>
  );
}
