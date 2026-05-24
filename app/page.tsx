export default function SoftEscapeWebsite() {
  return (
    <div className="min-h-screen bg-[#f3e4e8] text-[#5b392d] font-serif">
      {/* Hero Section */}
      <section
        className="relative h-[90vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-sm mb-4">
            Experiences Curated Beautifully
          </p>

          <h1 className="text-6xl md:text-8xl font-light mb-4 tracking-wide">
            Soft Escape
          </h1>

          <p className="text-2xl md:text-3xl mb-8 tracking-wide">
            Travel & Events
          </p>

          <button className="bg-white text-[#5b392d] px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:scale-105 transition-all shadow-xl">
            Learn More
          </button>
        </div>
      </section>

      {/* Intro Section */}
      <section className="grid md:grid-cols-2 gap-10 px-8 md:px-20 py-20 items-center">
        <div>
          <h2 className="text-5xl leading-tight mb-6">
            Welcome to stress free travel and event planning.
          </h2>

          <p className="text-lg leading-8 text-[#6b4b3d]">
            At Soft Escape, we specialize in curating luxurious travel and
            event experiences that remove the stress from planning. Whether
            you're organizing a birthday getaway, girls trip, romantic escape,
            destination celebration, or a last-minute vacation, we handle the
            details so you can enjoy the moment.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop"
            alt="Luxury vacation"
            className="rounded-3xl shadow-2xl h-[500px] object-cover w-full"
          />
        </div>
      </section>

      {/* Services */}
      <section className="px-8 md:px-20 py-20 bg-[#f8edf0]">
        <h2 className="text-5xl text-center mb-14">Services Offered</h2>

        <div className="grid md:grid-cols-5 gap-6">
          {[
            {
              title: 'Vacation Bookings',
              image:
                'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Events & Parties',
              image:
                'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Excursions',
              image:
                'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Hotel Bookings',
              image:
                'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Flyers & Invitations',
              image:
                'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
            },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-2xl mb-3">{service.title}</h3>

                <p className="text-sm text-[#7b5a4b] leading-6">
                  Luxury planning tailored to your experience.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="grid md:grid-cols-2 gap-10 px-8 md:px-20 py-20 items-center bg-white">
        <div>
          <h2 className="text-5xl mb-6">Travel Packages</h2>

          <p className="text-lg leading-8 text-[#6b4b3d] mb-6">
            Dreaming of a tropical beach vacation, luxury resort stay, girls
            getaway, or romantic escape? We create personalized travel
            experiences with curated accommodations, excursions, dining, and
            transportation.
          </p>

          <ul className="space-y-3 text-lg">
            <li>• Group Trips</li>
            <li>• Couples Getaways</li>
            <li>• Birthday Vacations</li>
            <li>• Luxury Resorts</li>
            <li>• All-Inclusive Packages</li>
          </ul>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1200&auto=format&fit=crop"
            alt="Travel Package"
            className="rounded-3xl shadow-2xl h-[500px] object-cover w-full"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-8 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop')",
          }}
        ></div>

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl mb-6">
            We Plan It. You Enjoy It.
          </h2>

          <p className="text-xl leading-8 mb-10 text-gray-200">
            From travel planning to unforgettable events, Soft Escape brings
            your vision to life with luxury, ease, and unforgettable details.
          </p>

          <button className="bg-[#f3e4e8] text-[#5b392d] px-10 py-4 rounded-full uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
            Book Your Escape
          </button>
        </div>
      </section>

      {/* Contact */}
      <footer className="bg-[#5b392d] text-white px-8 md:px-20 py-20">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-3xl mb-6">Contact</h3>
            <p className="leading-8 text-gray-200">
              Soft Escape Travel & Events
              <br />
              Harrisburg, PA
              <br />
              info@softescape.com
              <br />
              (717) 555-0198
            </p>
          </div>

          <div>
            <h3 className="text-3xl mb-6">Office Hours</h3>
            <p className="leading-8 text-gray-200">
              Monday – Friday
              <br />
              9:00 AM – 6:00 PM
              <br />
              Saturday
              <br />
              10:00 AM – 2:00 PM
            </p>
          </div>

          <div>
            <h3 className="text-3xl mb-6">Follow Us</h3>

            <div className="flex gap-4 mb-6">
              <div className="border border-white rounded-full px-5 py-2">
                Instagram
              </div>

              <div className="border border-white rounded-full px-5 py-2">
                Facebook
              </div>
            </div>

            <button className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-[#5b392d] transition-all">
              Schedule Consultation
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
