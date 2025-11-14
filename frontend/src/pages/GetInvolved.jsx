import { useState } from 'react';
import { volunteersAPI } from '../services/api';

const GetInvolved = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    skills: '',
    availability: '',
    interest_area: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await volunteersAPI.register(formData);
      setSuccess(true);
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        address: '',
        skills: '',
        availability: '',
        interest_area: '',
        message: '',
      });
    } catch (error) {
      alert('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Get Involved</h1>

      {/* Ways to Get Involved */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-8 rounded-lg text-center">
          <div className="text-5xl mb-4">🤝</div>
          <h2 className="text-2xl font-bold mb-4">Volunteer</h2>
          <p className="mb-4">Join our team of dedicated volunteers and make a direct impact in communities.</p>
          <a href="#volunteer-form" className="inline-block bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Apply Now
          </a>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-8 rounded-lg text-center">
          <div className="text-5xl mb-4">💰</div>
          <h2 className="text-2xl font-bold mb-4">Donate</h2>
          <p className="mb-4">Your financial support helps us expand our reach and create more impact.</p>
          <a href="/donate" className="inline-block bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Donate Now
          </a>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-8 rounded-lg text-center">
          <div className="text-5xl mb-4">🤝</div>
          <h2 className="text-2xl font-bold mb-4">Partner</h2>
          <p className="mb-4">Collaborate with us to create sustainable change through strategic partnerships.</p>
          <a href="/contact" className="inline-block bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Contact Us
          </a>
        </div>
      </div>

      {/* Volunteer Form */}
      <div id="volunteer-form" className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Volunteer Application</h2>

        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-green-800 mb-2">Application Submitted!</h3>
            <p className="text-gray-700">Thank you for your interest. We'll review your application and get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Availability</label>
                <input
                  type="text"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  placeholder="e.g., Weekends, Evenings"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="2"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Skills</label>
              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Teaching, Healthcare, IT, Fundraising, etc."
                required
                rows="2"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Interest Area</label>
              <select
                name="interest_area"
                value={formData.interest_area}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Area</option>
                <option value="education">Education</option>
                <option value="healthcare">Healthcare</option>
                <option value="women_empowerment">Women Empowerment</option>
                <option value="livelihood">Livelihood</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Message (Optional)</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:bg-gray-400"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default GetInvolved;
