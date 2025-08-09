import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BarChart3, Menu, X, Laptop, LineChart, BookOpen, Calendar, HelpCircle, Lock, DollarSign } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { useAuth } from '../../contexts/AuthContext';

interface NavbarProps {
  isScrolled: boolean;
}

export function Navbar({ isScrolled }: NavbarProps) {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services', icon: <Laptop size={16} /> },
    { label: 'Courses', path: '/courses', icon: <BookOpen size={16} /> },
    { label: 'Brokers', path: '/brokers', icon: <DollarSign size={16} /> },
    { label: 'Lot Size Calculator', path: '/lot-size-calculator', icon: <BarChart3 size={16} /> },
    { label: 'Trading Journal', path: '/trading-journal', icon: <LineChart size={16} /> },
    { label: 'Blog', path: '/blog', icon: <BookOpen size={16} /> },
    { label: 'Economic Calendar', path: '/economic-calendar', icon: <Calendar size={16} /> },
    { label: 'FAQ', path: '/faq', icon: <HelpCircle size={16} /> },
    { label: 'Privacy Policy', path: '/privacy-policy', icon: <Lock size={16} /> },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-white shadow-md bg-opacity-90 backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo className={isScrolled ? 'text-primary-600' : 'text-white'} />

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex items-center space-x-8">
              {navItems.slice(0, 7).map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'text-sm font-medium transition-colors duration-200 hover:text-primary-600',
                        isScrolled
                          ? isActive
                            ? 'text-primary-600'
                            : 'text-gray-700'
                          : isActive
                            ? 'text-primary-300'
                            : 'text-white'
                      )
                    }
                    end={item.path === '/'}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Login / Register Buttons */}
          {isAuthenticated ? (
            <div className="hidden lg:flex items-center space-x-3">
              <span className={cn(
                "text-sm",
                isScrolled ? "text-gray-700" : "text-white"
              )}>
                Welcome, {user?.first_name}
              </span>
              {isAdmin && (
                <Link to="/admin">
                  <Button
                    variant={isScrolled ? "outline" : "ghost"}
                    size="sm"
                    className={!isScrolled ? "text-white hover:text-white" : ""}
                  >
                    Admin
                  </Button>
                </Link>
              )}
              <Button
                variant={isScrolled ? "outline" : "ghost"}
                size="sm"
                onClick={logout}
                className={!isScrolled ? "text-white hover:text-white" : ""}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="hidden lg:flex items-center space-x-3">
              <Link to="/login">
                <Button
                  variant={isScrolled ? "outline" : "ghost"}
                  size="sm"
                  className={!isScrolled ? "text-white hover:text-white" : ""}
                >
                  Log In
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  variant="primary"
                  size="sm"
                >
                  Register
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-500 hover:text-gray-700 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out lg:hidden',
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-8">
            <Logo />
            <button
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="space-y-6">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center py-2 text-base font-medium transition-colors duration-200',
                        isActive
                          ? 'text-primary-600'
                          : 'text-gray-700 hover:text-primary-600'
                      )
                    }
                    onClick={closeMenu}
                    end={item.path === '/'}
                  >
                    {item.icon && <span className="mr-2">{item.icon}</span>}
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-gray-200">
              {isAuthenticated ? (
                <div className="flex flex-col space-y-3">
                  <div className="text-center text-gray-700">
                    Welcome, {user?.first_name}
                  </div>
                  {isAdmin && (
                    <Link to="/admin" onClick={closeMenu}>
                      <Button variant="outline" className="w-full justify-center">
                        Admin Dashboard
                      </Button>
                    </Link>
                  )}
                  <Button 
                    variant="outline" 
                    className="w-full justify-center"
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col space-y-3">
                  <Link to="/login" onClick={closeMenu}>
                    <Button variant="outline" className="w-full justify-center">
                      Log In
                    </Button>
                  </Link>
                  <Link to="/register" onClick={closeMenu}>
                    <Button variant="primary" className="w-full justify-center">
                      Register
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}