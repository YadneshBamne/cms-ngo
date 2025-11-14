import DonateForm from '../components/DonateForm';

const Donate = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Make a Donation</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Impact Information */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Your Impact Matters</h2>
          <p className="text-gray-700 mb-8 text-lg leading-relaxed">
            Every contribution, no matter the size, makes a real difference in the lives of those we serve. 
            Your donation helps us continue our mission of creating lasting change.
          </p>

          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-blue-800">$50</h3>
              <p className="text-gray-700">Provides school supplies for 5 children</p>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-green-800">$100</h3>
              <p className="text-gray-700">Supports healthcare for a family for one month</p>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-purple-800">$250</h3>
              <p className="text-gray-700">Funds vocational training for one woman</p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-yellow-800">$500</h3>
              <p className="text-gray-700">Sponsors a complete education for one child for a year</p>
            </div>
          </div>

          <div className="mt-8 bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold mb-4">Why Donate?</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                100% of your donation goes directly to programs
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Tax deductible under 80G
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Transparent and accountable use of funds
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Regular updates on impact created
              </li>
            </ul>
          </div>
        </div>

        {/* Donation Form */}
        <div>
          <DonateForm />
        </div>
      </div>
    </div>
  );
};

export default Donate;
