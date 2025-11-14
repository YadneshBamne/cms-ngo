import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">
            NGO Portal
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-blue-200 transition">Home</Link>
            <Link to="/about" className="hover:text-blue-200 transition">About</Link>
            <Link to="/work" className="hover:text-blue-200 transition">Our Work</Link>
            <Link to="/projects" className="hover:text-blue-200 transition">Projects</Link>
            <Link to="/media" className="hover:text-blue-200 transition">Media</Link>
            <Link to="/get-involved" className="hover:text-blue-200 transition">Get Involved</Link>
            <Link to="/blog" className="hover:text-blue-200 transition">Blog</Link>
            <Link to="/contact" className="hover:text-blue-200 transition">Contact</Link>
            <Link to="/donate" className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg font-semibold transition">
              Donate Now
            </Link>
            {user ? (
              <button onClick={logout} className="hover:text-blue-200 transition">
                Logout
              </button>
            ) : (
              <Link to="/auth" className="hover:text-blue-200 transition">Login</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block hover:text-blue-200 transition">Home</Link>
            <Link to="/about" className="block hover:text-blue-200 transition">About</Link>
            <Link to="/work" className="block hover:text-blue-200 transition">Our Work</Link>
            <Link to="/projects" className="block hover:text-blue-200 transition">Projects</Link>
            <Link to="/media" className="block hover:text-blue-200 transition">Media</Link>
            <Link to="/get-involved" className="block hover:text-blue-200 transition">Get Involved</Link>
            <Link to="/blog" className="block hover:text-blue-200 transition">Blog</Link>
            <Link to="/contact" className="block hover:text-blue-200 transition">Contact</Link>
            <Link to="/donate" className="block bg-yellow-500 px-4 py-2 rounded-lg font-semibold">Donate Now</Link>
            {user ? (
              <button onClick={logout} className="block hover:text-blue-200 transition">Logout</button>
            ) : (
              <Link to="/auth" className="block hover:text-blue-200 transition">Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
