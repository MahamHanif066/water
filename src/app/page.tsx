import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-sky-50 via-blue-50 to-white min-h-screen">

      {/* Navbar */}

      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-3xl font-extrabold text-blue-700">
            Khushaab Water
          </h1>

          <div className="hidden md:flex gap-8 font-semibold text-slate-700">
            <a href="#" className="hover:text-blue-700 duration-300">Home</a>
            <a href="#about" className="hover:text-blue-700 duration-300">About</a>
            <a href="#features" className="hover:text-blue-700 duration-300">Features</a>
            <a href="#contact" className="hover:text-blue-700 duration-300">Contact</a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}

      <section className="pt-32 pb-20">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">
              💧 Premium Mineral Water
            </span>

            <h1 className="text-6xl font-extrabold leading-tight mt-8 text-slate-900">
              Refresh Your Life
              <br />
              with
              <span className="text-blue-600"> Khushaab Water</span>
            </h1>

            <p className="mt-8 text-lg text-slate-600 leading-8">
              Experience crystal-clear purity with every sip. Our advanced
              purification process ensures fresh, healthy, and safe drinking
              water for your home, office, and daily lifestyle.
            </p>

            <div className="mt-10 flex gap-5">

              <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition">
                Order Now
              </button>

              <button className="border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-8 py-4 rounded-xl font-bold transition">
                Learn More
              </button>

            </div>

          </div>

          {/* Right Image */}

          <div className="relative">

            <Image
              src="/hero-water.jpg"
              alt="Khushaab Water"
              width={550}
              height={650}
              className="rounded-[35px] shadow-2xl object-cover hover:scale-105 duration-500"
            />

            <div className="absolute -bottom-6 -left-6 bg-white shadow-2xl rounded-2xl px-6 py-5">

              <h2 className="text-3xl font-bold text-blue-700">
                99.9%
              </h2>

              <p className="text-gray-600">
                Pure & Mineral Rich Water
              </p>

            </div>

          </div>

        </div>

      </section>
            {/* About Section */}

      <section
        id="about"
        className="py-24 bg-gradient-to-br from-white via-sky-50 to-blue-100"
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}

          <div className="relative">

            <Image
              src="/pure-water.jpg"
              alt="Pure Water"
              width={520}
              height={650}
              className="rounded-[35px] shadow-2xl object-cover hover:scale-105 duration-500"
            />

            <div className="absolute top-6 left-6 bg-blue-700 text-white px-6 py-4 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold">100%</h2>
              <p>Safe Drinking Water</p>
            </div>

          </div>

          {/* Right */}

          <div>

            <span className="text-blue-700 font-bold uppercase tracking-[4px]">
              About Us
            </span>

            <h2 className="text-5xl font-extrabold text-slate-900 mt-5 leading-tight">
              Freshness You Can
              <br />
              Trust Every Day
            </h2>

            <p className="text-slate-600 leading-8 mt-8">
              Khushaab Water provides premium-quality purified mineral water
              using modern filtration technology. Every bottle is carefully
              tested to deliver purity, freshness, and a refreshing taste that
              keeps your family healthy and hydrated.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">

              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-blue-200 hover:-translate-y-2 transition">

                <div className="text-5xl mb-4">💧</div>

                <h3 className="text-xl font-bold mb-3">
                  Crystal Pure
                </h3>

                <p className="text-gray-600">
                  Multi-stage purification removes impurities while keeping
                  essential minerals.
                </p>

              </div>

              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-blue-200 hover:-translate-y-2 transition">

                <div className="text-5xl mb-4">🧪</div>

                <h3 className="text-xl font-bold mb-3">
                  Quality Tested
                </h3>

                <p className="text-gray-600">
                  Every bottle passes strict quality control before delivery.
                </p>

              </div>

              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-blue-200 hover:-translate-y-2 transition">

                <div className="text-5xl mb-4">🚚</div>

                <h3 className="text-xl font-bold mb-3">
                  Fast Delivery
                </h3>

                <p className="text-gray-600">
                  Quick delivery for homes, offices, restaurants, and events.
                </p>

              </div>

              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-blue-200 hover:-translate-y-2 transition">

                <div className="text-5xl mb-4">🌍</div>

                <h3 className="text-xl font-bold mb-3">
                  Eco Friendly
                </h3>

                <p className="text-gray-600">
                  Safe packaging with care for both people and the environment.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Why Choose Us */}

      <section id="features" className="py-24 bg-blue-700 text-white">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-extrabold text-center mb-16">
            Why Choose Khushaab Water?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center hover:scale-105 duration-300">

              <div className="text-6xl mb-5">💙</div>

              <h3 className="text-2xl font-bold mb-4">
                Healthy Hydration
              </h3>

              <p className="text-blue-100">
                Mineral-rich water keeps you refreshed, active, and energized.
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center hover:scale-105 duration-300">

              <div className="text-6xl mb-5">⭐</div>

              <h3 className="text-2xl font-bold mb-4">
                Premium Quality
              </h3>

              <p className="text-blue-100">
                Trusted quality with every bottle produced under hygienic
                conditions.
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center hover:scale-105 duration-300">

              <div className="text-6xl mb-5">🏆</div>

              <h3 className="text-2xl font-bold mb-4">
                Customer Satisfaction
              </h3>

              <p className="text-blue-100">
                Dedicated to providing reliable service and exceptional
                freshness every day.
              </p>

            </div>

          </div>

        </div>

      </section>
            {/* Statistics */}

      <section className="py-24 bg-gradient-to-r from-sky-100 via-white to-blue-100">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:-translate-y-2 duration-300">

              <h2 className="text-5xl font-extrabold text-blue-700">
                10K+
              </h2>

              <p className="mt-4 text-gray-600">
                Happy Customers
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:-translate-y-2 duration-300">

              <h2 className="text-5xl font-extrabold text-blue-700">
                99.9%
              </h2>

              <p className="mt-4 text-gray-600">
                Pure Water
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:-translate-y-2 duration-300">

              <h2 className="text-5xl font-extrabold text-blue-700">
                24/7
              </h2>

              <p className="mt-4 text-gray-600">
                Fast Delivery
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:-translate-y-2 duration-300">

              <h2 className="text-5xl font-extrabold text-blue-700">
                100%
              </h2>

              <p className="mt-4 text-gray-600">
                Customer Satisfaction
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Contact */}

      <section
        id="contact"
        className="py-24 bg-gradient-to-r from-blue-700 via-sky-600 to-cyan-500 text-white"
      >

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-extrabold">
            Stay Hydrated With Khushaab Water
          </h2>

          <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto leading-8">
            Choose purity, freshness and quality with every bottle.
            We deliver healthy drinking water for your home,
            office and business.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-2xl">

              <div className="text-5xl mb-5">📍</div>

              <h3 className="text-2xl font-bold">
                Address
              </h3>

              <p className="mt-4 text-gray-600">
                Khushab, Punjab, Pakistan
              </p>

            </div>

            <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-2xl">

              <div className="text-5xl mb-5">📞</div>

              <h3 className="text-2xl font-bold">
                Phone
              </h3>

              <p className="mt-4 text-gray-600">
                +92 300 1234567
              </p>

            </div>

            <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-2xl">

              <div className="text-5xl mb-5">✉️</div>

              <h3 className="text-2xl font-bold">
                Email
              </h3>

              <p className="mt-4 text-gray-600">
                info@khushaabwater.com
              </p>

            </div>

          </div>

          <button className="mt-12 bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-sky-100 transition duration-300">
            Order Water Now
          </button>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-[#0B1F3A] text-white py-10">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-extrabold text-sky-400">
            Khushaab Water
          </h2>

          <p className="mt-5 text-gray-300">
            💧 Pure Water • Healthy Life • Trusted Quality
          </p>

          <div className="flex justify-center gap-8 mt-8">

            <a href="#" className="hover:text-sky-400">
              Home
            </a>

            <a href="#about" className="hover:text-sky-400">
              About
            </a>

            <a href="#features" className="hover:text-sky-400">
              Features
            </a>

            <a href="#contact" className="hover:text-sky-400">
              Contact
            </a>

          </div>

          <div className="border-t border-gray-700 mt-8 pt-6">

            <p className="text-gray-400">
              © 2026 Khushaab Water. All Rights Reserved.
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
}