export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold">Cutivo</h1>
      <p className="mt-3 text-lg text-gray-600">
        Discover salons, book your seat, and manage appointments.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {['Find a salon', 'Book a seat', 'Rate your visit'].map((step) => (
          <div key={step} className="rounded-lg border bg-white p-5 shadow-sm">
            <p className="font-medium">{step}</p>
          </div>
        ))}
      </section>

      <p className="mt-10 text-sm text-gray-500">
        Frontend scaffold ready. Backend API expected at{' '}
        <code>{process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'}</code>.
      </p>
    </main>
  );
}
