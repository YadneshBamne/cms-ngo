const OurWork = () => {
  const programs = [
    {
      title: 'Education Programs',
      icon: '📚',
      description: 'Providing quality education to underprivileged children through schools, scholarships, and learning centers.',
      initiatives: [
        'Primary and Secondary Education',
        'Skill Development Training',
        'Scholarship Programs',
        'Digital Literacy Initiatives'
      ]
    },
    {
      title: 'Healthcare Initiatives',
      icon: '🏥',
      description: 'Ensuring access to quality healthcare services and promoting health awareness in rural communities.',
      initiatives: [
        'Mobile Health Clinics',
        'Maternal and Child Health',
        'Preventive Healthcare Camps',
        'Health Education Programs'
      ]
    },
    {
      title: 'Women Empowerment',
      icon: '👩',
      description: 'Empowering women through education, skill training, and entrepreneurship opportunities.',
      initiatives: [
        'Vocational Training Programs',
        'Self-Help Groups',
        'Microfinance Support',
        'Leadership Development'
      ]
    },
    {
      title: 'Livelihood Programs',
      icon: '💼',
      description: 'Creating sustainable livelihood opportunities through skill development and entrepreneurship.',
      initiatives: [
        'Skill Training Workshops',
        'Job Placement Assistance',
        'Entrepreneurship Support',
        'Agricultural Development'
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Our Work</h1>

      <div className="mb-16 text-center max-w-3xl mx-auto">
        <p className="text-xl text-gray-700 leading-relaxed">
          We work across multiple sectors to create comprehensive and sustainable change in the communities we serve. 
          Our programs are designed to address the root causes of poverty and inequality.
        </p>
      </div>

      <div className="space-y-12">
        {programs.map((program, index) => (
          <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center p-12">
                <div className="text-center text-white">
                  <div className="text-6xl mb-4">{program.icon}</div>
                  <h2 className="text-3xl font-bold">{program.title}</h2>
                </div>
              </div>
              <div className="md:w-2/3 p-8">
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  {program.description}
                </p>
                <h3 className="text-xl font-bold mb-4">Key Initiatives:</h3>
                <ul className="space-y-3">
                  {program.initiatives.map((initiative, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span className="text-gray-700">{initiative}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Impact Section */}
      <section className="mt-16 bg-gray-50 rounded-lg p-12">
        <h2 className="text-3xl font-bold text-center mb-8">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Education</h3>
            <p className="text-gray-700">Over 10,000 children provided with quality education and scholarships.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 text-green-600">Healthcare</h3>
            <p className="text-gray-700">50,000+ people reached through healthcare camps and mobile clinics.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 text-purple-600">Women Empowerment</h3>
            <p className="text-gray-700">5,000+ women trained and empowered through our programs.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 text-yellow-600">Livelihoods</h3>
            <p className="text-gray-700">3,000+ individuals trained and placed in sustainable jobs.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;
