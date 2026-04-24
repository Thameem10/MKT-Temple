import React, { useState } from "react";
import { motion } from "framer-motion";
import { Save, Globe } from "lucide-react";
import toast from "react-hot-toast";
import { editProfile } from "../../services/services";

interface ProfileFormData {
  username: string;
  oldPassword: string;
  newPassword: string;
}

export function EditProfile() {
  const username = localStorage.getItem("adminUser") || "";
  console.log(username);
  const [formData, setFormData] = useState<ProfileFormData>({
    username: username,
    oldPassword: "",
    newPassword: ""
  });

  const handleGeneralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await editProfile(formData);
      if (response.data.message) {
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
        setFormData({
          username: "",
          oldPassword: "",
          newPassword: ""
        });
      }
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
          Edit Profile
        </h1>
        <p className="text-gray-600">Manage Your Profile</p>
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
              General Profile Settings
            </h2>
          </div>

          <form onSubmit={handleGeneralSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                username
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                disabled
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Old Password
              </label>
              <input
                type="text"
                value={formData.oldPassword}
                onChange={(e) =>
                  setFormData({ ...formData, oldPassword: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                New Password
              </label>
              <input
                type="text"
                value={formData.newPassword}
                onChange={(e) =>
                  setFormData({ ...formData, newPassword: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon tamil-text"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-maroon text-white py-2 rounded-lg font-medium hover:bg-maroon/90 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Profile
            </button>
          </form>
        </motion.div>
      </div>
    </>
  );
}
