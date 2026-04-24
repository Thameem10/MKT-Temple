import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { AboutUs } from "./pages/AboutUs";
import { Gallery } from "./pages/Gallery";
import { Bookings } from "./pages/Bookings";
import { Events } from "./pages/Events";
import { EventDetails } from "./pages/EventDetails";
import { Contact } from "./pages/Contact";
import { Dashboard } from "./pages/Dashboard";
import { MyBookings } from "./pages/MyBookings";
import { MyDonations } from "./pages/MyDonations";
import { BookingHistory } from "./pages/BookingHistory";
import { Notifications } from "./pages/Notifications";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminLayout } from "./components/admin/AdminLayout";
import { AdminServices } from "./pages/admin/AdminServices";
import { AdminEvents } from "./pages/admin/AdminEvents";
import { AdminGallery } from "./pages/admin/AdminGallery";
import { AdminUsers } from "./pages/admin/AdminUsers";
import { AdminSettings } from "./pages/admin/AdminSettings";
import { AdminFestivalCalendar } from "./pages/admin/AdminFestivalCalendar";
import { AdminBookings } from "./pages/admin/AdminBookings";
import { Services } from "./pages/ServicesPage";
import { EventCalendar } from "./pages/EventCalendar";
import { VolunteerUs } from "./pages/VolunteerUs";
import { EditProfile } from "./pages/admin/EditProfile";
import { AdminGalleryNew } from "./pages/admin/AdminGalleryNew";
import AdminContact from "./pages/admin/AdminContact";
import AdminVolunteer from "./pages/admin/AdminVolunteer";
import { AdminTempleTiming } from "./pages/admin/AdminTempleTiming";
import { AdminTempleResource } from "./pages/admin/AdminTempleResource";
// Admin route protection
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem("adminAuthenticated") === "true";
  const isAuthenticatedToken = localStorage.getItem("adminAuthenticatedToken");
  if (isAuthenticatedToken && isAuthenticated) {
    return <>{children}</>;
  }
  return <Navigate to="/admin" replace />;
  // return isAuthenticated ? <>{children}</> : <Navigate to="/admin" replace />;
}

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import PageNotFound from "./components/PageNotFound";
import AdminPageNotFound from "./components/admin/AdminPageNotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Routes>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="services" element={<AdminServices />} />
                  <Route path="events" element={<AdminEvents />} />
                  <Route path="gallery" element={<AdminGalleryNew />} />
                  <Route path="/gallery-new" element={<AdminGallery />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route
                    path="festival-calendar"
                    element={<AdminFestivalCalendar />}
                  />
                  <Route path="bookings" element={<AdminBookings />} />
                  <Route path="edit-profile" element={<EditProfile />} />
                  <Route path="contacts" element={<AdminContact />} />
                  <Route path="volunteers" element={<AdminVolunteer />} />
                  <Route path="temple-timing" element={<AdminTempleTiming />} />
                  <Route path="temple-resource" element={<AdminTempleResource />} />
                  <Route path="*" element={<AdminPageNotFound />} />
                </Routes>
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Public Routes */}
        <Route
          path="/*"
          element={
            <GoogleReCaptchaProvider
              reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
            >
              <div className="min-h-screen bg-pattern flex flex-col">
                <Header setIsMenuOpen={setIsMenuOpen} />
                <main className="flex-grow">
                  <ScrollToTop />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about-us" element={<AboutUs />} />
                    <Route path="/gallery" element={<Gallery />} />
                    {/* <Route path="/bookings" element={<Bookings />} /> */}
                    <Route path="/services" element={<Services />} />
                    {/* <Route path="/events" element={<Events />} /> */}
                    <Route path="/event-calendar" element={<EventCalendar />} />
                    <Route path="/volunteer-us" element={<VolunteerUs />} />
                    {/* <Route path="/events/:id" element={<EventDetails />} /> */}
                    <Route path="/contact-us" element={<Contact />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    {/* <Route path="/my-bookings" element={<MyBookings />} /> */}
                    {/* <Route path="/donations" element={<MyDonations />} /> */}
                    {/* <Route path="/history" element={<BookingHistory />} /> */}
                    {/* <Route path="/notifications" element={<Notifications />} /> */}
                    <Route path="*" element={<PageNotFound />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </GoogleReCaptchaProvider>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
