import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Save, Globe, Mail, Phone, MapPin, Timer } from "lucide-react";
import { createSetting, getSetting } from "../../services/services";
import { toast } from "react-hot-toast";

interface Setting {
  email: string;
  phone: string;
  temple_name: string;
  temple_name_in_tamil: string;
  address: string;
  week_days_time: string;
  week_end_time: string;
  logo_url: string;
}

export function AdminSettings() {
  const [settingData, setSettingData] = useState<Setting | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [generalSettings, setGeneralSettings] = useState({
    temple_name: "",
    temple_name_in_tamil: "",
    email: "",
    phone: "",
    address: "",
    week_days_time: "",
    week_end_time: ""
  });

  const fetchSetting = async () => {
    const res = await getSetting();
    const data = res.data.data;

    setSettingData(data);

    setGeneralSettings({
      temple_name: data.temple_name,
      temple_name_in_tamil: data.temple_name_in_tamil,
      email: data.email,
      phone: data.phone,
      address: data.address,
      week_days_time: data.week_days_time,
      week_end_time: data.week_end_time
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLogoFile(file); // store File for upload
    setPreview(URL.createObjectURL(file)); // preview
  };

  // const [notificationSettings, setNotificationSettings] = useState({
  //   emailNotifications: true,
  //   smsNotifications: true,
  //   bookingConfirmations: true,
  //   eventReminders: true,
  //   newsletterUpdates: true
  // });

  const handleGeneralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(generalSettings).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (logoFile) {
      formData.append("logo_file", logoFile);
    }

    const response = await createSetting(formData);
    toast.success(response.data.message);
    fetchSetting();
  };

  // const handleNotificationSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   // Handle notification settings update
  //   alert("Notification settings updated successfully!");
  // };

  useEffect(() => {
    fetchSetting();
  }, []);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
          Settings
        </h1>
        <p className="text-gray-600">
          Manage temple system settings and configurations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Globe className="w-5 h-5 text-gray-600" />
            <h2 className="text-xl font-poppins font-bold text-gray-800">
              General Settings
            </h2>
          </div>

          <form onSubmit={handleGeneralSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Temple Name
              </label>
              <input
                type="text"
                value={generalSettings.temple_name}
                onChange={(e) =>
                  setGeneralSettings({
                    ...generalSettings,
                    temple_name: e.target.value
                  })
                }
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Tamil Name
              </label>
              <input
                type="text"
                value={generalSettings.temple_name_in_tamil}
                onChange={(e) =>
                  setGeneralSettings({
                    ...generalSettings,
                    temple_name_in_tamil: e.target.value
                  })
                }
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon tamil-text"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Contact Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={generalSettings.email}
                  onChange={(e) =>
                    setGeneralSettings({
                      ...generalSettings,
                      email: e.target.value
                    })
                  }
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Contact Phone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  value={generalSettings.phone}
                  onChange={(e) =>
                    setGeneralSettings({
                      ...generalSettings,
                      phone: e.target.value
                    })
                  }
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Temple Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={generalSettings.address}
                  onChange={(e) =>
                    setGeneralSettings({
                      ...generalSettings,
                      address: e.target.value
                    })
                  }
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Week Days Timing
              </label>
              <div className="relative">
                <Timer className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={generalSettings.week_days_time}
                  onChange={(e) =>
                    setGeneralSettings({
                      ...generalSettings,
                      week_days_time: e.target.value
                    })
                  }
                  placeholder="5:30 AM - 8:30 PM"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Week End Timing
              </label>
              <div className="relative">
                <Timer className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={generalSettings.week_end_time}
                  onChange={(e) =>
                    setGeneralSettings({
                      ...generalSettings,
                      week_end_time: e.target.value
                    })
                  }
                  placeholder="5:30 AM - 8:30 PM"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Image
              </label>
              <input
                type="file"
                id="imageUpload"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              />
              {settingData?.logo_url && (
                <img
                  src={preview || settingData?.logo_url}
                  alt="Logo Preview"
                  className="mt-2 w-40 h-40 object-cover rounded-lg"
                />
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-maroon text-white py-2 rounded-lg font-medium hover:bg-maroon/90 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save General Settings
            </button>
          </form>
        </motion.div>

        {/* Notification Settings */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5 text-gray-600" />
            <h2 className="text-xl font-poppins font-bold text-gray-800">Notification Settings</h2>
          </div>

          <form onSubmit={handleNotificationSubmit} className="space-y-6">
            <div className="space-y-4">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.emailNotifications}
                  onChange={(e) => setNotificationSettings({
                    ...notificationSettings,
                    emailNotifications: e.target.checked
                  })}
                  className="w-4 h-4 text-maroon focus:ring-maroon rounded"
                />
                <span className="text-gray-700">Enable Email Notifications</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.smsNotifications}
                  onChange={(e) => setNotificationSettings({
                    ...notificationSettings,
                    smsNotifications: e.target.checked
                  })}
                  className="w-4 h-4 text-maroon focus:ring-maroon rounded"
                />
                <span className="text-gray-700">Enable SMS Notifications</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.bookingConfirmations}
                  onChange={(e) => setNotificationSettings({
                    ...notificationSettings,
                    bookingConfirmations: e.target.checked
                  })}
                  className="w-4 h-4 text-maroon focus:ring-maroon rounded"
                />
                <span className="text-gray-700">Send Booking Confirmations</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.eventReminders}
                  onChange={(e) => setNotificationSettings({
                    ...notificationSettings,
                    eventReminders: e.target.checked
                  })}
                  className="w-4 h-4 text-maroon focus:ring-maroon rounded"
                />
                <span className="text-gray-700">Send Event Reminders</span>
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.newsletterUpdates}
                  onChange={(e) => setNotificationSettings({
                    ...notificationSettings,
                    newsletterUpdates: e.target.checked
                  })}
                  className="w-4 h-4 text-maroon focus:ring-maroon rounded"
                />
                <span className="text-gray-700">Send Newsletter Updates</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-maroon text-white py-2 rounded-lg font-medium hover:bg-maroon/90 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Notification Settings
            </button>
          </form>
        </motion.div> */}
      </div>
    </>
  );
}
