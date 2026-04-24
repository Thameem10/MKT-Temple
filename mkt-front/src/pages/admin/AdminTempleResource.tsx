import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, Search } from "lucide-react";
import toast from "react-hot-toast";
import {
  getAllTempleResource,
  createTempleResource,
  updateTempleResource,
  deleteTempleResourceById,
  updateTempleResourceStatus
} from "../../services/services";
import confirmToast from "../../components/admin/ConfirmBox";
import TempleResourceForm from "../../components/admin/TempleResourceForm";
import { TempleResource, TempleResourceFormData } from "../../interfaces";

export function AdminTempleResource() {
  const [resources, setResources] = useState<TempleResource[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<TempleResource | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formData, setFormData] = useState<TempleResourceFormData>({
    name: "",
    name_in_tamil: "",
    description: "",
    image_file: null
  });

  const fetchResources = async (pageNumber: number = 1) => {
    try {
      const response = await getAllTempleResource(pageNumber);
      setResources(response.data.data.datas);
      setTotalPages(response.data.data.totalPages);
      setPage(response.data.data.currentPage);
    } catch (error: any) {
      setResources([]);
      toast.error(error.response?.data?.message || "Failed to fetch resources");
    }
  };

  const filteredResources = resources.filter(
    (r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.name_in_tamil.includes(searchTerm) ||
      r.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image_file: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOpenModal = (resource?: TempleResource) => {
    if (resource) {
      setEditingResource(resource);
      setFormData({
        name: resource.name,
        name_in_tamil: resource.name_in_tamil,
        description: resource.description,
        image_file: null // Will be handled if user selects a new one
      });
      setImagePreview(resource.image_url);
    } else {
      setEditingResource(null);
      setFormData({
        name: "",
        name_in_tamil: "",
        description: "",
        image_file: null
      });
      setImagePreview(null);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("name_in_tamil", formData.name_in_tamil);
    data.append("description", formData.description);
    if (formData.image_file instanceof File) {
      data.append("image_file", formData.image_file);
    }

    try {
      if (editingResource) {
        data.append("resource_id", String(editingResource.id));
        const response = await updateTempleResource(data);
        toast.success(response.data.message);
      } else {
        if (!formData.image_file) {
          toast.error("Image is required");
          return;
        }
        const response = await createTempleResource(data);
        toast.success(response.data.message);
      }
      fetchResources(page);
      setIsModalOpen(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const toggleStatus = async (id: number) => {
    confirmToast("Are you sure you want to change status?", async () => {
      try {
        const resource = resources.find((r) => r.id === id);
        if (!resource) return;
        const newStatus = resource.status === "active" ? "inactive" : "active";
        const response = await updateTempleResourceStatus({
          resource_id: id,
          status: newStatus
        });
        toast.success(response.data.message);
        fetchResources(page);
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Failed to update status");
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this resource?")) {
      try {
        const response = await deleteTempleResourceById(id);
        toast.success(response.data.message);
        fetchResources(page);
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Failed to delete resource");
      }
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  return (
    <>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
            Temple Resources
          </h1>
          <p className="text-gray-600">Manage digital resources and publications</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-maroon text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-maroon/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Resource
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search resources..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredResources.map((resource) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg border-2 border-gray-100 overflow-hidden hover:border-maroon/20 transition-colors"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={resource.image_url}
                  alt={resource.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-poppins font-bold text-gray-900">
                      {resource.name}
                    </h3>
                    <p className="tamil-text text-maroon">
                      {resource.name_in_tamil}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleStatus(resource.id)}
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      resource.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {resource.status.charAt(0).toUpperCase() + resource.status.slice(1)}
                  </button>
                </div>

                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {resource.description}
                </p>

                <div className="flex justify-end gap-2 mt-6">
                  <button
                    onClick={() => handleOpenModal(resource)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(resource.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="p-6 border-t border-gray-200 flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => fetchResources(p)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  page === p
                    ? "bg-maroon text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <TempleResourceForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          setIsModalOpen={setIsModalOpen}
          editingResource={editingResource}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          handleImageChange={handleImageChange}
        />
      )}
    </>
  );
}
