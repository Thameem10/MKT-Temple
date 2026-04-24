import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, Search, X, Save } from "lucide-react";
import api from "../../services/api";
import toast from "react-hot-toast";

interface GalleryItem {
  id: string;
  name: string;
  description: string;
  thumb_file: string;
  category: string;
  date: string;
  status: "published" | "draft";
}
interface GalleryItemFormData {
  name: string;
  description: string;
  thumb_file: string;
  category: string;
  date: string;
}
export function AdminGallery() {
  const IMAGE_URL = import.meta.env.VITE_IMAGE_URL;
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryItem | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [formData, setFormData] = useState<GalleryItemFormData>({
    name: "",
    description: "",
    thumb_file: "",
    category: "",
    date: ""
  });

  const fetchGallery = async () => {
    try {
      await api
        .get("/admin/gallerymanagement")
        .then((response) => {
          setGalleryItems(response.data.data);
        })
        .catch((error) => {
          toast.error(error.response.data.message);
          setGalleryItems([]);
        });
    } catch (error: any) {
      toast.error(error.response.data.message);
      setGalleryItems([]);
    }
  };
  const handleOpenModal = (galleryItems?: GalleryItem) => {
    setIsModalOpen(true);
    if (galleryItems) {
      setEditingImage(galleryItems);
      setFormData({
        name: galleryItems.name,
        description: galleryItems.description,
        thumb_file: galleryItems.thumb_file,
        category: galleryItems.category,
        date: galleryItems.date
      });
    } else {
      setEditingImage(null);
      setFormData({
        name: "",
        description: "",
        thumb_file: "",
        category: "",
        date: ""
      });
    }
    setIsModalOpen(true);
  };
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const render = new FileReader();
      render.onloadend = () => {
        setFormData({ ...formData, thumb_file: render.result as string });
      };
      render.readAsDataURL(file);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fileFormData = new FormData();
    fileFormData.append("name", formData.name);
    fileFormData.append("description", formData.description);
    fileFormData.append("category", formData.category);
    fileFormData.append("date", formData.date);
    if (selectedFile) {
      fileFormData.append("thumb_file", selectedFile);
    }

    try {
      if (editingImage) {
        await api
          .put(`/admin/gallerymanagement/${editingImage.id}`, fileFormData, {
            headers: { "Content-Type": "multipart/form-data" }
          })
          .then((response) => {
            toast.success(response.data.message);
          })
          .catch((error) => {
            toast.error(error.response.data.message);
          });
      } else {
        fileFormData.append("status", "published");
        await api
          .post(`/admin/gallerymanagement/create`, fileFormData, {
            headers: {
              "Content-Type": `multipart/form-data`
            }
          })
          .then((response) => {
            toast.success(response.data.message);
          })
          .catch((error) => {
            toast.error(error.response.data.message);
          });
      }
      fetchGallery();
      setIsModalOpen(false);
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  };
  const filteredItems = galleryItems.filter(
    (item) =>
      (selectedCategory === null || item.category === selectedCategory) &&
      (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const deleteGallery = async (id: String) => {
    if (window.confirm("Are you sure you want to delete this Gallery Item?")) {
      try {
        await api
          .delete(`/admin/gallerymanagement/${id}`)
          .then((response) => {
            fetchGallery();
            toast.success(response.data.message);
          })
          .catch((error) => {
            toast.error(error.response.data.message);
          });
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);
  const uniqueCategories = Array.from(
    new Set(galleryItems.map((item) => item.category))
  );

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
            Gallery Management
          </h1>
          <p className="text-gray-600">Manage temple photos and media</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800"
        >
          <Plus className="w-5 h-5" />
          Add New Image
        </button>
      </div>
      {/* Category Filter */}
      <div className="flex gap-4 mb-4 overflow-x-auto">
        {uniqueCategories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg ${selectedCategory === category ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-800"}`}
          >
            {category}
          </button>
        ))}
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 rounded-lg ${selectedCategory === null ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-800"}`}
        >
          All
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search gallery..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:border-gray-300 focus:ring-0"
            />
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-50 rounded-lg overflow-hidden"
            >
              <div className="aspect-video relative group">
                <img
                  src={item.thumb_file}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleOpenModal(item)}
                    className="p-2 bg-white rounded-full text-blue-600 hover:text-blue-800"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteGallery(item.id)}
                    className="p-2 bg-white rounded-full text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{item.category}</span>
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gallery Form Modal */}
      {isModalOpen && (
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
                <label className="block text-gray-700 font-medium mb-2">
                  name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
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
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Date
                </label>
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
                <label className="block text-gray-700 font-medium mb-2">
                  Image
                </label>
                <input
                  type="file"
                  id="imageUpload"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                />
                {formData.thumb_file && (
                  <img
                    src={`${IMAGE_URL}/${formData.thumb_file}`}
                    alt="Preview"
                    className="mt-2 w-full h-40 object-cover rounded-lg"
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
                  {editingImage ? "Update Item" : "Add Item"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
