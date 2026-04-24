import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Image,
  BookOpen,
  Settings,
  LogOut,
  Contact,
  PersonStanding,
  Clock,
  BookOpenCheck
} from "lucide-react";

interface MenuItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const src = `${import.meta.env.BASE_URL}assets/images/user.png`;

  const menuItems: MenuItem[] = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: BookOpen, label: "Temple Services", path: "/admin/services" },
    // { icon: Calendar, label: 'Events', path: '/admin/events' },
    {
      icon: Calendar,
      label: "Festival Calendar",
      path: "/admin/festival-calendar"
    },
    // { icon: Clock, label: 'Booking History', path: '/admin/bookings' },
    { icon: Image, label: "Gallery", path: "/admin/gallery" },
    // { icon: Users, label: 'Users', path: '/admin/users' },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
    { icon: Contact, label: "Contacts", path: "/admin/contacts" },
    { icon: PersonStanding, label: "Volunteers", path: "/admin/volunteers" },
    { icon: Clock, label: "Temple Timing", path: "/admin/temple-timing" },
    { icon: BookOpenCheck, label: "Temple Resource", path: "/admin/temple-resource" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminAuthenticated");
    localStorage.removeItem("adminAuthenticatedToken");
    localStorage.removeItem("adminUser");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 fixed h-screen overflow-y-auto">
          <div className="p-6">
            <h1 className="text-xl font-poppins font-bold text-gray-800">
              Admin Panel
            </h1>
          </div>

          <nav className="px-4 pb-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      location.pathname === item.path
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64">
          <header className="h-16 bg-white shadow-md flex justify-between items-center px-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Welcome, Admin</h2>
            <div className="relative">
              <button
                className="flex items-center gap-2 p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setDropdownOpen(!isDropdownOpen)}
              >
                <img src={src} alt="Avatar" className="object-cover w-8 h-8" />
                {/* <User className="w-7 h-7" /> */}
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md">
                  <ul className="py-2 text-sm text-gray-700">
                    <li>
                      <Link
                        to="/admin/edit-profile"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        <span>Edit Profile</span>
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </header>
          <div className="p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
