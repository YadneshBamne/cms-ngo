const About = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">About Us</h1>

      {/* Mission Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-xl leading-relaxed">
            To create a lasting impact in the lives of underprivileged children and communities by providing 
            access to quality education, healthcare, and opportunities for sustainable livelihoods. We believe 
            every individual deserves a chance to thrive and reach their full potential.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              We envision a world where every child has access to quality education, healthcare, and opportunities 
              to build a better future. Through our comprehensive programs and community engagement, we strive to 
              break the cycle of poverty and empower individuals to become agents of change in their communities.
            </p>
          </div>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Vision Image Placeholder</p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our History</h2>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold mb-2">2015 - Foundation</h3>
              <p className="text-gray-700">Started with a mission to provide education to underprivileged children in rural areas.</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold mb-2">2018 - Expansion</h3>
              <p className="text-gray-700">Extended our reach to healthcare and women empowerment programs.</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold mb-2">2020 - Recognition</h3>
              <p className="text-gray-700">Received national recognition for our impactful work in rural development.</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold mb-2">2025 - Present</h3>
              <p className="text-gray-700">Operating in 15+ states with 50+ active projects impacting thousands of lives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">💙</div>
            <h3 className="text-xl font-bold mb-2">Compassion</h3>
            <p className="text-gray-700">We approach every situation with empathy and understanding.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-bold mb-2">Integrity</h3>
            <p className="text-gray-700">We maintain transparency and accountability in all our actions.</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="text-xl font-bold mb-2">Excellence</h3>
            <p className="text-gray-700">We strive for the highest standards in everything we do.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
