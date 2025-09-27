export default function ChiniotPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 to-gray-900 text-white flex flex-col items-center p-10">
      {/* Title */}
      <h1 className="text-4xl font-bold text-yellow-400 drop-shadow-lg mb-6">
        🏙️ Chiniot City
      </h1>

      {/* Content */}
      <div className="max-w-3xl bg-white/10 p-6 rounded-xl shadow-lg leading-relaxed space-y-4">
        <p>
          <strong>Chiniot</strong> is a historic city located in Punjab,
          Pakistan. It is well known for its{" "}
          <span className="text-yellow-300 font-semibold">wood carving</span>,
          mosques, and cultural heritage. The city lies beautifully on the bank
          of the Chenab River.
        </p>

        <p>
          Chiniot is famous for producing{" "}
          <span className="text-yellow-300 font-semibold">
            world-class furniture
          </span>{" "}
          with artistic designs. Skilled craftsmen of Chiniot are recognized
          worldwide.
        </p>

        <p>
          One of the iconic landmarks of Chiniot is the{" "}
          <span className="text-yellow-300 font-semibold">Umar Hayat Mahal</span>
          , a masterpiece of Mughal and Islamic architecture.
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-10 text-gray-300">
        Made with ❤️ for Chiniot
      </footer>
    </main>
  );
}
