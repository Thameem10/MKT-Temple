import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { createApiVolunteer } from "../services/services";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  phone_no: string;
}

export function VolunteerUs() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone_no: ""
  });
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!executeRecaptcha) {
      toast.error("ReCAPTCHA not ready yet");
      setLoading(false);
      return;
    }

    try {
      const token = await executeRecaptcha("volunteer");
      if (!token) {
        toast.error("Failed to generate reCAPTCHA token");
        setLoading(false);
        return;
      }

      const updateFormData = {
        ...formData,
        recaptchaToken: token,
        title: "Volunteer Us Message"
      };
      const response = await createApiVolunteer(updateFormData);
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
            Volunteer Us
          </h1>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Get in touch with us for any queries about temple services volunteer
            Services.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-poppins font-bold text-brown mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-brown font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  maxLength={50}
                  onChange={(e) => {
                    const value = e.target.value;

                    // Allow only letters + spaces
                    if (/^[A-Za-z\s]*$/.test(value)) {
                      setFormData({ ...formData, name: value });
                    }
                  }}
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
        </div>
      </div>
    </section>
  );
}
