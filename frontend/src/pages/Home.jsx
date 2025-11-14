import { useState, useEffect } from 'react';

const Home = () => {
  const [projects, setProjects] = useState([
    { id: 1, name: "Street Dog Rescue", description: "Emergency medical care for injured strays", image: "🐕" },
    { id: 2, name: "Adoption Drive", description: "Finding forever homes for rescued pups", image: "🏠" },
    { id: 3, name: "Vaccination Camp", description: "Free vaccinations for community dogs", image: "💉" }
  ]);
  const [stats] = useState({
    total_projects: 48,
    total_beneficiaries: 3200,
    total_volunteers: 156,
    total_donation_amount: "45,000"
  });

  return (
    <div className="min-h-screen bg-amber-50" style={{ cursor: `url('/cursor.cur') 32 32, auto` }}>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-400 to-amber-500 text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-6xl font-bold mb-6">🐾 Paws & Hearts</h1>
          <p className="text-2xl mb-4">Where Every Tail Has a Tale</p>
          <p className="text-lg mb-8 opacity-90">Rescuing, rehabilitating, and rehoming dogs in need</p>
          <button className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-100 transition shadow-lg">
            Meet Our Dogs
          </button>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-md text-center hover:shadow-xl transition">
              <div className="text-5xl mb-3">🐕</div>
              <h3 className="text-4xl font-bold text-orange-500 mb-2">{stats.total_projects}</h3>
              <p className="text-gray-600 font-medium">Rescue Missions</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-md text-center hover:shadow-xl transition">
              <div className="text-5xl mb-3">❤️</div>
              <h3 className="text-4xl font-bold text-red-500 mb-2">{stats.total_beneficiaries}</h3>
              <p className="text-gray-600 font-medium">Dogs Saved</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-md text-center hover:shadow-xl transition">
              <div className="text-5xl mb-3">👥</div>
              <h3 className="text-4xl font-bold text-blue-500 mb-2">{stats.total_volunteers}</h3>
              <p className="text-gray-600 font-medium">Volunteers</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-md text-center hover:shadow-xl transition">
              <div className="text-5xl mb-3">💰</div>
              <h3 className="text-4xl font-bold text-green-500 mb-2">₹{stats.total_donation_amount}</h3>
              <p className="text-gray-600 font-medium">Raised</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-bold text-center mb-4 text-gray-800">Our Programs</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Making a difference, one paw at a time</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-amber-50 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="bg-gradient-to-br from-orange-300 to-amber-400 h-48 flex items-center justify-center text-8xl">
                  {project.image}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{project.name}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-5xl font-bold mb-6">Be a Hero for a Furry Friend 🦸‍♀️</h2>
          <p className="text-xl mb-10 opacity-95">Every contribution helps us save more lives and create more happy endings</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition shadow-lg">
              🎁 Donate Now
            </button>
            <button className="bg-amber-400 text-gray-800 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-300 transition shadow-lg">
              🤝 Volunteer With Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-lg mb-2">🐾 Paws & Hearts NGO</p>
          <p className="text-gray-400">Because every dog deserves a loving home</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;