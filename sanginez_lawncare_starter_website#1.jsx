export default function SanginezLawncareWebsite() {
  const services = [
    "Lawn Mowing",
    "Edging",
    "Mulching",
    "Weed Control",
    "Leaf Cleanup",
    "Bush Trimming",
  ];

  return (
    <div className="min-h-screen bg-green-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-green-800 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-wide">
            Sanginez Lawncare
          </h1>

          <nav className="flex gap-6 text-lg">
            <a href="#home" className="hover:text-green-200 transition">
              Home
            </a>
            <a href="#services" className="hover:text-green-200 transition">
              Services
            </a>
            <a href="#contact" className="hover:text-green-200 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Home Page */}
      <section
        id="home"
        className="relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.postimg.cc/T1Wjn7sc/IMG-0589.jpg')",
          minHeight: "600px",
        }}
      >
        <div className="bg-black/50 min-h-[600px] flex items-center">
          <div className="max-w-6xl mx-auto px-6 text-white text-center w-full">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
              Professional Lawncare Services
            </h2>

            <p className="text-xl max-w-2xl mx-auto mb-8 text-green-100">
              Reliable mowing, landscaping, and outdoor maintenance to keep
              your property looking its best.
            </p>

            <a
              href="#contact"
              className="inline-block bg-green-600 hover:bg-green-500 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </section>

      {/* Services Page */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-green-800 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600">
              Quality lawncare and landscaping services for homes and businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service}
                className="bg-green-50 rounded-3xl shadow-lg p-8 hover:-translate-y-1 transition"
              >
                <div className="h-14 w-14 rounded-2xl bg-green-100 flex items-center justify-center mb-5 text-2xl">
                  🌿
                </div>

                <h3 className="text-2xl font-semibold mb-3">{service}</h3>

                <p className="text-gray-600">
                  Professional and dependable service to keep your yard looking
                  clean and healthy year-round.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Page */}
      <section id="contact" className="bg-green-800 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-green-100 mb-10 text-lg">
            Reach out today for a free estimate.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p>(615) 554-3885</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p>sanginezjaime@gmail.com</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p>Robertson County, Tennessee</p>
            </div>
          </div>

          <form className="bg-white text-gray-900 rounded-3xl p-8 shadow-2xl grid gap-5 text-left">
            <div>
              <label className="block mb-2 font-medium">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Message</label>
              <textarea
                rows={5}
                placeholder="Tell us about your project"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <button
              type="submit"
              className="bg-green-700 hover:bg-green-600 transition text-white rounded-2xl py-4 font-semibold text-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-6 text-sm">
        © 2026 Sanginez Lawncare. All rights reserved.
      </footer>
    </div>
  );
}
