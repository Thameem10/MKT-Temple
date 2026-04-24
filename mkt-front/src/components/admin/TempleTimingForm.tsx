import React from "react";
import { motion } from "framer-motion";
import { X, Save, Bell, Sun, Moon, Star, Sparkles } from "lucide-react";
import { TempleTimingProps } from "../../interfaces";

const icons = [
  { name: "Bell", icon: Bell },
  { name: "Sun", icon: Sun },
  { name: "Moon", icon: Moon },
  { name: "Star", icon: Star },
  { name: "Sparkles", icon: Sparkles }
];

const TempleTimingForm: React.FC<TempleTimingProps> = ({
  formData,
  setFormData,
  handleSubmit,
  setIsModalOpen,
  editingTiming
}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-poppins font-bold text-gray-800">
            {editingTiming ? "Edit Temple Timing" : "Add New Temple Timing"}
          </h2>
          <button
            onClick={() => setIsModalOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Ritual Name</label>
            <input
              type="text"
              value={formData.ritual}
              onChange={(e) =>
                setFormData({ ...formData, ritual: e.target.value })
              }
              maxLength={60}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Tamil Ritual Name</label>
            <input
              type="text"
              value={formData.ritual_in_tamil}
              onChange={(e) =>
                setFormData({ ...formData, ritual_in_tamil: e.target.value })
              }
              maxLength={60}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon tamil-text"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Time (e.g., 6:00 AM)</label>
            <input
              type="text"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
              placeholder="6:00 AM"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              maxLength={150}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Icon</label>
            <div className="flex gap-4 flex-wrap">
              {icons.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setFormData({ ...formData, icon: item.name })}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      formData.icon === item.name
                        ? "border-maroon bg-maroon/5 text-maroon"
                        : "border-gray-100 hover:border-maroon/20 text-gray-400"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-maroon text-white hover:bg-maroon/90 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {editingTiming ? "Update Timing" : "Add Timing"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default TempleTimingForm;
