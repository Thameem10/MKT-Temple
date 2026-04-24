import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  User,
  BookTemplate as Temple,
  X,
  Settings,
  LogOut,
  Edit3,
  Calendar,
  Heart,
  History,
  Bell,
  LayoutDashboard
} from "lucide-react";
import { LoginModal } from "./LoginModal";
import { getApiSetting } from "../services/services";

interface HeaderProps {
  setIsMenuOpen: (isOpen: boolean) => void;
}

export function Header({ setIsMenuOpen }: HeaderProps) {
  const [isOpen, setIsOpenInternal] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [logoImage, setLogoImage] = useState<string>();
  const location = useLocation();
  const navigate = useNavigate();

  const publicMenuItems = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about-us" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    // { label: 'Bookings', href: '/bookings' },
    // { label: 'Events', href: '/events' },
    { label: "Event Calendar", href: "/event-calendar" },
    { label: "Volunteer us", href: "/volunteer-us" },
    { label: "Contact us", href: "/contact-us" }
  ];

  const memberMenuItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Bookings", href: "/my-bookings", icon: Calendar },
    { label: "My Donations", href: "/donations", icon: Heart },
    { label: "Booking History", href: "/history", icon: History },
    { label: "Notifications", href: "/notifications", icon: Bell }
  ];

  const toggleMenu = () => {
    const newState = !isOpen;
    setIsOpenInternal(newState);
    setIsMenuOpen(newState);
  };

  const handleLoginClick = () => {
    setIsLoginModalOpen(true);
    setIsOpenInternal(false);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsProfileMenuOpen(false);
    navigate("/");
  };

  const fetchSetting = async () => {
    const res = await getApiSetting();
    const data = res.data.data;
    setLogoImage(data?.logo_url);
  };
  useEffect(() => {
    fetchSetting();
  }, []);

  return (
    <>
      {isAuthenticated && (
        <div className="fixed top-0 left-0 right-0 bg-gold/10 text-maroon py-1.5 text-center text-sm z-50 font-medium">
          Welcome to Member Area
        </div>
      )}
      <header
        className={`fixed w-full bg-maroon text-white shadow-lg z-40 ${isAuthenticated ? "mt-7" : ""}`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Temple Name */}
            <Link to="/" className="flex items-center space-x-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                <img src={logoImage} alt="logo" width={40} height={40} />
              </div>
              <div className="flex-shrink">
                <h2 className="font-poppins font-bold text-sm md:text-lg leading-tight">
                  ஸ்ரீ மன்மத காருணீஸ்வரர் கோயில்
                </h2>
                <p className="tamil-text text-xs md:text-sm">
                  Sri Manmatha Karuneshvarar Temple
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {/* Navigation Links */}
              <div className="flex space-x-6">
                {isAuthenticated
                  ? memberMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className={`hover:text-gold transition-colors flex items-center gap-2 ${location.pathname === item.href ? "text-gold" : ""
                        }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  ))
                  : publicMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className={`hover:text-gold transition-colors ${location.pathname === item.href ? "text-gold" : ""
                        }`}
                    >
                      {item.label}
                    </Link>
                  ))}
              </div>

              {/* Login/Account Button */}
              {/* {isAuthenticated ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center space-x-2 bg-gold text-maroon px-4 py-2 rounded-full hover:bg-orange transition"
                  >
                    <div className="w-8 h-8 bg-maroon rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-gold" />
                    </div>
                    <span>My Account</span>
                  </button>

                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-2 z-50">
                      <button className="w-full text-left px-4 py-2 text-brown hover:bg-maroon/5 flex items-center gap-2">
                        <Edit3 className="w-4 h-4" />
                        Edit Profile
                      </button>
                      <button className="w-full text-left px-4 py-2 text-brown hover:bg-maroon/5 flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                      <hr className="my-2 border-brown/10" />
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={handleLoginClick}
                  className="flex items-center space-x-1 bg-gold text-maroon px-4 py-2 rounded-full hover:bg-orange transition"
                >
                  <User size={20} />
                  <span>Login</span>
                </button>
              )} */}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-maroon border-t border-white/10 shadow-lg">
              <div className="flex flex-col p-4 space-y-4">
                {isAuthenticated
                  ? memberMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className={`hover:text-gold transition-colors py-3 px-4 rounded-lg flex items-center gap-2 ${location.pathname === item.href
                          ? "text-gold bg-white/10"
                          : "hover:bg-white/5"
                        }`}
                      onClick={toggleMenu}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  ))
                  : publicMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className={`hover:text-gold transition-colors py-3 px-4 rounded-lg ${location.pathname === item.href
                          ? "text-gold bg-white/10"
                          : "hover:bg-white/5"
                        }`}
                      onClick={toggleMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                {/* <hr className="border-white/10" />
                {isAuthenticated ? (
                  <>
                    <button className="flex items-center gap-2 text-white py-3 px-4 hover:bg-white/5 rounded-lg">
                      <Edit3 className="w-5 h-5" />
                      Edit Profile
                    </button>
                    <button className="flex items-center gap-2 text-white py-3 px-4 hover:bg-white/5 rounded-lg">
                      <Settings className="w-5 h-5" />
                      Settings
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-red-400 py-3 px-4 hover:bg-white/5 rounded-lg"
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleLoginClick}
                    className="flex items-center justify-center space-x-2 bg-gold text-maroon px-4 py-3 rounded-lg hover:bg-orange transition w-full"
                  >
                    <User size={20} />
                    <span>Login</span>
                  </button>
                )} */}
              </div>
            </div>
          )}
        </nav>

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSuccess={handleLoginSuccess}
          redirectTo="/dashboard"
        />
      </header>
    </>
  );
}
