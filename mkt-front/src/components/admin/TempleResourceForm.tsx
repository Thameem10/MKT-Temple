import React from "react";
import { motion } from "framer-motion";
import { X, Save } from "lucide-react";
import { TempleResourceProps } from "../../interfaces";

const TempleResourceForm: React.FC<TempleResourceProps> = ({
  formData,
  setFormData,
  handleSubmit,
  setIsModalOpen,
  editingResource,
  imagePreview,
  handleImageChange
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
            {editingResource ? "Edit Temple Resource" : "Add New Temple Resource"}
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
            <label className="block text-gray-700 font-medium mb-2">Resource Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              maxLength={60}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Tamil Name</label>
            <input
              type="text"
              value={formData.name_in_tamil}
              onChange={(e) =>
                setFormData({ ...formData, name_in_tamil: e.target.value })
              }
              maxLength={60}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon tamil-text"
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
            <label className="block text-gray-700 font-medium mb-2">Resource Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-maroon/10 file:text-maroon hover:file:bg-maroon/20"
              required={!editingResource}
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-4 w-full h-48 object-cover rounded-lg border border-gray-100"
              />
            )}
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
              {editingResource ? "Update Resource" : "Add Resource"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default TempleResourceForm;
