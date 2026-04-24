import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { createApiContact, getApiSetting } from "../services/services";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  phone_no: string;
}

interface Setting {
  email: string;
  phone: string;
  temple_name: string;
  temple_name_in_tamil: string;
  address: string;
  week_end_time: string;
  week_days_time: string;
}

export function Contact() {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [SettingData, setSettingData] = useState<Setting>();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone_no: ""
  });
  const [loading, setLoading] = useState(false);

  const fetchSetting = async () => {
    try {
      const response = await getApiSetting();
      if (response.data.success) {
        setSettingData(response.data.data);
      }
    } catch (error) {
      console.log(`Failed to load TempleTimings. Please try again later.`);
    }
  };

  useEffect(() => {
    fetchSetting();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!executeRecaptcha) {
      toast.error("ReCAPTCHA not ready yet");
      setLoading(false);
      return;
    }
    try {
      const token = await executeRecaptcha("contact");
      if (!token) {
        toast.error("Failed to generate reCAPTCHA token");
        setLoading(false);
        return;
      }

      const updateFormData = {
        ...formData,
        recaptchaToken: token,
        title: "Contact Us Message"
      };

      const response = await createApiContact(updateFormData);
      toast.success(response.data.message);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        phone_no: ""
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-poppins font-bold text-brown mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Get in touch with us for any queries about temple services, events,
            or general information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-poppins font-bold text-brown mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-brown font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      const value = e.target.value;

                      // Allow only letters + spaces
                      if (/^[A-Za-z\s]*$/.test(value)) {
                        setFormData({ ...formData, name: value });
                      }
                    }}
                    maxLength={50}
                    className="w-full px-4 py-2 rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-brown font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                    placeholder="Your email"
                    required
                  />
                </div>
                <div>
                  <label className="block text-brown font-medium mb-2">
                    Phone No
                  </label>
                  <input
                    type="text"
                    value={formData.phone_no}
                    maxLength={15}
                    onChange={(e) => {
                      const value = e.target.value;

                      // Allow only digits
                      if (/^\d*$/.test(value)) {
                        setFormData({ ...formData, phone_no: value });
                      }
                    }}
                    className="w-full px-4 py-2 rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                    placeholder="Your phone number"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-brown font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  maxLength={60}
                  className="w-full px-4 py-2 rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                  placeholder="Message subject"
                  required
                />
              </div>

              <div>
                <label className="block text-brown font-medium mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  maxLength={500}
                  className="w-full px-4 py-2 rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                  rows={6}
                  placeholder="Your message"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-maroon text-white px-6 py-3 rounded-lg font-medium hover:bg-maroon/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-poppins font-bold text-xl text-brown mb-4">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-maroon/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-maroon" />
                  </div>
                  <div>
                    <p className="font-medium text-brown">Phone</p>
                    <p className="text-brown/70">
                      <a
                        href={SettingData?.phone}
                        className="hover:text-maroon"
                      >
                        {SettingData?.phone}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-maroon/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-maroon" />
                  </div>
                  <div>
                    <p className="font-medium text-brown">Email</p>
                    <p className="text-brown/70">
                      <a
                        href={SettingData?.email}
                        className="hover:text-maroon"
                      >
                        {SettingData?.email}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-maroon/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-maroon" />
                  </div>
                  <div>
                    <p className="font-medium text-brown">Address</p>
                    <p className="text-brown/70">{SettingData?.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-poppins font-bold text-xl text-brown mb-4">
                Temple Hours
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-maroon" />
                  <div>
                    <p className="font-medium text-brown">Weekdays</p>
                    <p className="text-brown/70">
                      {SettingData?.week_days_time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-maroon" />
                  <div>
                    <p className="font-medium text-brown">Weekends</p>
                    <p className="text-brown/70">
                      {SettingData?.week_end_time}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-poppins font-bold text-xl text-brown mb-4">
                Location Map
              </h3>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7773031426937!2d103.86334407590202!3d1.3088788986786952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da19ca92f07b1f%3A0xccfb0ba09118aa13!2sSri%20Manmatha%20Karuneshvarar%20Temple!5e0!3m2!1sen!2sin!4v1770182823837!5m2!1sen!2sin"
                className="w-full h-[400px] rounded-xl border-0 shadow-md"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                title="Temple Location Map"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
