import { motion } from "framer-motion";
import { X, Save } from "lucide-react";
import { Galleryprops } from "../../interfaces";

const GalleryForm: React.FC<Galleryprops> = ({
  formData,
  setFormData,
  handleSubmit,
  setIsModalOpen,
  handleGalleryThumbnailChange,
  handleGalleryImageChange,
  handleRemoveImage,
  handleRemoveThumbnail,
  thumbnailPreview,
  imagePreviews,
  editingImage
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
            {editingImage ? "Edit Image" : "Add New Image"}{" "}
          </h2>
          <button
            onClick={() => setIsModalOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            {" "}
            <X className="w-5 h-5" />{" "}
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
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
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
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
            <label className="block text-gray-700 font-medium mb-2">
              Category
            </label>
            <input
              type="text"
              value={formData.category_name}
              onChange={(e) =>
                setFormData({ ...formData, category_name: e.target.value })
              }
              maxLength={60}
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
              readOnly
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              required
            />
          </div>
          <div>
            {/* 🔹 Thumbnail Upload */}
            <label className="block text-gray-700 font-medium mb-2">
              Thumbnail Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleGalleryThumbnailChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg mb-4"
            />

            {thumbnailPreview && (
              <div className="mb-6">
                <div className="relative group w-40 h-40">
                  <img
                    src={thumbnailPreview}
                    className="w-40 h-40 object-cover object-top rounded-lg"
                  />

                  <button
                    type="button"
                    onClick={handleRemoveThumbnail}
                    className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* 🔹 Gallery Images Upload */}
            <label className="block text-gray-700 font-medium mb-2">
              Gallery Images
            </label>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryImageChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
            />

            {imagePreviews.length > 0 && (
              <div className="mt-4">
                <div className="grid grid-cols-3 gap-3">
                  {imagePreviews.map((img: any, index: number) => (
                    <div key={index} className="relative group">
                      <img
                        src={img.url}
                        className="w-full h-32 object-cover object-top rounded-lg"
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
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
              {editingImage ? "Update Item" : "Add Item"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default GalleryForm;
