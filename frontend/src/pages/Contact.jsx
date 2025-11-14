import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-700 mb-8 text-lg">
            Have questions or want to learn more about our work? We'd love to hear from you!
          </p>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="text-blue-600 text-2xl mr-4">📍</div>
              <div>
                <h3 className="font-bold mb-1">Address</h3>
                <p className="text-gray-700">123 NGO Street, Mumbai, Maharashtra 400001, India</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-blue-600 text-2xl mr-4">📧</div>
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <p className="text-gray-700">info@ngoportal.org</p>
                <p className="text-gray-700">support@ngoportal.org</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-blue-600 text-2xl mr-4">📞</div>
              <div>
                <h3 className="font-bold mb-1">Phone</h3>
                <p className="text-gray-700">+91 123 456 7890</p>
                <p className="text-gray-700">+91 098 765 4321</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-blue-600 text-2xl mr-4">🕒</div>
              <div>
                <h3 className="font-bold mb-1">Office Hours</h3>
                <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-700">Saturday: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-8">
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-600 hover:text-blue-800 text-2xl">Facebook</a>
              <a href="#" className="text-blue-400 hover:text-blue-600 text-2xl">Twitter</a>
              <a href="#" className="text-pink-600 hover:text-pink-800 text-2xl">Instagram</a>
              <a href="#" className="text-red-600 hover:text-red-800 text-2xl">YouTube</a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <ContactForm />
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Find Us</h2>
        <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Google Maps Placeholder - Integrate with Google Maps API</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
