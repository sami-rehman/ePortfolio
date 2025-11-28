import { Link, useLocation } from 'react-router-dom';
import logoImage from '../components/media/Sami-icon.webp';

interface NavigationProps {
  darkMode?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ darkMode = false }) => {
  const location = useLocation();
  const navBgColor = darkMode ? 'bg-neutral-800' : 'bg-white border-b border-gray-200';
  const linkColor = darkMode ? 'text-white' : 'text-neutral-900';
  const hoverColor = darkMode ? 'hover:text-gray-300' : 'hover:text-neutral-600';
  const activeBorderColor = darkMode ? 'border-white' : 'border-neutral-900';

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className={navBgColor}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logoImage} alt="Logo" className="w-16 h-16 cursor-pointer" />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-10">
            <Link 
              to="/" 
              className={`${linkColor} ${hoverColor} transition-colors text-base ${
                isActive('/') ? `border-b-2 ${activeBorderColor} pb-1` : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`${linkColor} ${hoverColor} transition-colors text-base ${
                isActive('/about') ? `border-b-2 ${activeBorderColor} pb-1` : ''
              }`}
            >
              About Me
            </Link>
            <Link 
              to="/portfolio" 
              className={`${linkColor} ${hoverColor} transition-colors text-base ${
                isActive('/portfolio') ? `border-b-2 ${activeBorderColor} pb-1` : ''
              }`}
            >
              Portfolio
            </Link>
            <Link 
              to="/contact" 
              className={`${linkColor} ${hoverColor} transition-colors text-base ${
                isActive('/contact') ? `border-b-2 ${activeBorderColor} pb-1` : ''
              }`}
            >
              Contact
            </Link>
            <a 
              href="https://linkedin.com/in/samiurrehman1" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${linkColor} ${hoverColor} transition-colors`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
