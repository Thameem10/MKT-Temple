import { motion } from "framer-motion";
import { X, Save } from "lucide-react";
import { Categoryprops } from "../../interfaces";

const CategoryForm: React.FC<Categoryprops> = ({
  categoryFormData,
  setCategoryFormData,
  handleCateSubmit,
  handleThumbnailChange,
  setIsCategoryModalOpen,
  editingCategory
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
            {" "}
            {editingCategory ? "Edit Category" : "Add New Category"}{" "}
          </h2>
          <button
            onClick={() => setIsCategoryModalOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            {" "}
            <X className="w-5 h-5" />{" "}
          </button>
        </div>
        <form onSubmit={handleCateSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              value={categoryFormData.name}
              onChange={(e) =>
                setCategoryFormData({
                  ...categoryFormData,
                  name: e.target.value
                })
              }
              maxLength={60}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              value={categoryFormData.description}
              onChange={(e) =>
                setCategoryFormData({
                  ...categoryFormData,
                  description: e.target.value
                })
              }
              maxLength={150}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              rows={3}
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Date</label>
            <input
              type="date"
              value={categoryFormData.date}
              onChange={(e) =>
                setCategoryFormData({
                  ...categoryFormData,
                  date: e.target.value
                })
              }
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Thumbnail
            </label>
            <input
              type="file"
              id="imageUpload"
              accept="image/*"
              onChange={handleThumbnailChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
            />
            {categoryFormData.thumb_file && (
              <img
                src={categoryFormData.thumb_file}
                alt="Preview"
                className="mt-2 w-full h-60 object-cover object-top rounded-lg"
              />
            )}
          </div>
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => setIsCategoryModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-maroon text-white hover:bg-maroon/90 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {editingCategory ? "Update Category" : "Add Category"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CategoryForm;
