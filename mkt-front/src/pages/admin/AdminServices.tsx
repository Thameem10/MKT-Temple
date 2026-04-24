import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Save,
  IndianRupee,
  Clock,
  Star,
  BookOpen,
  Flame,
  Gift
} from "lucide-react";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  getAllService,
  createService,
  updateService,
  deleteServiceById,
  getServiceType,
  updateServiceStatus
} from "../../services/services";
import confirmToast from "../../components/admin/ConfirmBox";

interface Service {
  name: string;
  id: number;
  status: string;
  created_at: Date;
  updated_at: Date;
  name_in_tamil: string;
  description: string;
  slug: string;
  price: number;
  duration: string;
  type: string;
  icon: string;
  requirements: string[];
  benefits: string[];
  created_by: number;
  updated_by: number;
}

interface ServiceFormData {
  name: string;
  name_in_tamil: string;
  description: string;
  price: number;
  duration: string;
  type: string;
  icon: string;
  requirements: string[];
  benefits: string[];
}

export function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [serviceTypes, setServiceTypes] = useState<
    { key: string; label: string }[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState<ServiceFormData>({
    name: "",
    name_in_tamil: "",
    description: "",
    price: 0,
    duration: "",
    type: "other",
    icon: "",
    requirements: [""],
    benefits: [""]
  });

  const formatDuration = (totalMinutes: string) => {
    const minutes = Number(totalMinutes);
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hrs > 0 && mins > 0) return `${hrs} hours ${mins} minutes`;
    if (hrs > 0) return `${hrs} hours`;
    return `${mins} minutes`;
  };

  const parseDurationToMinutes = (duration: string): string => {
    let totalMinutes = 0;

    const hoursMatch = duration.match(/(\d+)\s*hour/);
    const minutesMatch = duration.match(/(\d+)\s*minute/);

    if (hoursMatch) {
      totalMinutes += Number(hoursMatch[1]) * 60;
    }

    if (minutesMatch) {
      totalMinutes += Number(minutesMatch[1]);
    }

    return String(totalMinutes);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "athma-shanti":
        return Star;
      case "athma-jothi":
        return Flame;
      case "archana":
        return Gift;
      default:
        return BookOpen;
    }
  };

  // Get All Temple Service
  const fetchServices = async () => {
    try {
      const response = await getAllService();
      setServices(response.data.data.services);
    } catch (error: any) {
      setServices([]);
      toast.error(error.response.data.message);
    }
  };

  // Get All Temple Service Type
  const fetchServicesTypes = async () => {
    try {
      const response = await getServiceType();
      setServiceTypes(response.data.data);
      console.log(response.data.data);
    } catch (error: any) {
      setServices([]);
      toast.error(error.response.data.message);
    }
  };

  const filteredServices = services.filter(
    (service) =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.name_in_tamil.includes(searchTerm) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (service?: Service) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name,
        name_in_tamil: service.name_in_tamil,
        description: service.description,
        price: service.price,
        duration: parseDurationToMinutes(service.duration),
        type: service.type,
        icon: service.icon,
        requirements: service.requirements || [""],
        benefits: service.benefits || [""]
      });
    } else {
      setEditingService(null);
      setFormData({
        name: "",
        name_in_tamil: "",
        description: "",
        price: 0,
        duration: "",
        type: "other",
        icon: "",
        requirements: [""],
        benefits: [""]
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const updatedService = {
      ...formData,

      icon:
        formData.type === "athma-shanti"
          ? "Star"
          : formData.type === "athma-jothi"
            ? "Flame"
            : formData.type === "archana"
              ? "Gift"
              : "BookOpen"
    };
    try {
      if (editingService) {
        const updatePayload = {
          service_id: editingService.id,
          ...updatedService,
          duration: formatDuration(updatedService.duration),
          price: Number(updatedService.price)
        };
        const response = await updateService(updatePayload);
        toast.success(response.data.message);
        if (response.data.success) {
          fetchServices();
        }
      } else {
        // Create New Temple Service
        const createDatas = {
          ...updatedService,
          duration: formatDuration(updatedService.duration),
          status: "active"
        };
        const response = await createService(createDatas);
        toast.success(response.data.message);
        if (response.data.success) {
          fetchServices();
        }
      }
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
    setIsModalOpen(false);
    console.log(editingService?.id);
  };

  const toggleServiceStatus = async (id: number) => {
    try {
      confirmToast("Are you sure you want to change status?", async () => {
        const currentData = services.find((s) => s.id === id);
        if (!currentData) {
          toast.error("Service not found");
          return;
        }
        const updatedStatus =
          currentData.status === "active" ? "inactive" : "active";
        const response = await updateServiceStatus({
          service_id: id,
          status: updatedStatus
        });
        if (response.data.success) {
          toast.success(response.data.message);
          fetchServices();
        }
      });
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  };

  // Delete Temple Service
  const deleteService = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        const response = await deleteServiceById(id);
        toast.success(response.data.message);
        if (response.data.success) {
          fetchServices();
        }
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
    }
  };

  const addListItem = async (field: "requirements" | "benefits") => {
    setFormData({
      ...formData,
      [field]: [...formData[field], ""]
    });
  };

  const removeListItem = (
    field: "requirements" | "benefits",
    index: number
  ) => {
    setFormData({
      ...formData,
      [field]: formData[field].filter((_, i) => i !== index)
    });
  };

  const updateListItem = (
    field: "requirements" | "benefits",
    index: number,
    value: string
  ) => {
    const newList = [...formData[field]];
    newList[index] = value;
    setFormData({
      ...formData,
      [field]: newList
    });
  };

  useEffect(() => {
    fetchServices();
    fetchServicesTypes();
  }, []);

  console.log(formData);

  return (
    <>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
            Temple Services
          </h1>
          <p className="text-gray-600">Manage temple services and rituals</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-maroon text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-maroon/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Service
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
              placeholder="Search services..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredServices.map((service) => {
            const Icon = getIcon(service.type);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg border-2 border-gray-100 overflow-hidden hover:border-maroon/20 transition-colors"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-maroon/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-maroon" />
                      </div>
                      <div>
                        <h3 className="font-poppins font-bold text-gray-900">
                          {service.name}
                        </h3>
                        <p className="tamil-text text-maroon">
                          {service.name_in_tamil}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleServiceStatus(service.id)}
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        service.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {service.status.charAt(0).toUpperCase() +
                        service.status.slice(1)}
                    </button>
                  </div>

                  <p className="text-gray-600 mb-4">{service.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <IndianRupee className="w-4 h-4" />
                      <span>{service.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration}</span>
                    </div>
                  </div>

                  {service.requirements && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">
                        Requirements:
                      </h4>
                      <ul className="list-disc list-inside space-y-1">
                        {service.requirements.map((req, index) => (
                          <li key={index} className="text-gray-600 text-sm">
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {service.benefits && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 mb-2">
                        Benefits:
                      </h4>
                      <ul className="list-disc list-inside space-y-1">
                        {service.benefits.map((benefit, index) => (
                          <li key={index} className="text-gray-600 text-sm">
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex justify-end gap-2 mt-6">
                    <button
                      onClick={() => handleOpenModal(service)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteService(service.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-poppins font-bold text-gray-800">
                {editingService ? "Edit Service" : "Add New Service"}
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
                <label className="block text-gray-700 font-medium mb-2">
                  Service Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as any })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                  required
                >
                  {serviceTypes.map((type) => (
                    <option key={type.key} value={type.key}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Service Name
                </label>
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
                  Tamil Name
                </label>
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Price (₹)
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          price: Number(e.target.value)
                        })
                      }
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Duration
                  </label>

                  <div className="flex gap-2">
                    {/* Hours dropdown */}
                    <div className="relative flex-1">
                      <select
                        value={Math.floor(Number(formData.duration) / 60) || ""}
                        onChange={(e) => {
                          const hours = Number(e.target.value);
                          const minutes = Number(formData.duration) % 60;
                          setFormData({
                            ...formData,
                            duration: String(hours * 60 + minutes)
                          });
                        }}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-maroon/20 bg-white"
                      >
                        <option value="0">0</option>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(
                          (hr) => (
                            <option key={hr} value={hr}>
                              {hr}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    {/* Minutes dropdown */}
                    <div className="relative flex-1">
                      <select
                        value={Number(formData.duration) % 60}
                        onChange={(e) => {
                          const mins = Number(e.target.value);
                          const hours = Math.floor(
                            Number(formData.duration) / 60
                          );
                          setFormData({
                            ...formData,
                            duration: String(hours * 60 + mins)
                          });
                        }}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-maroon/20 bg-white"
                      >
                        {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map(
                          (min) => (
                            <option key={min} value={min}>
                              {min}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mt-3">
                    Total : {formatDuration(formData.duration)}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Requirements
                </label>
                <div className="space-y-3">
                  {formData.requirements.map((req, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={req}
                        onChange={(e) =>
                          updateListItem("requirements", index, e.target.value)
                        }
                        maxLength={60}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                        placeholder="Enter requirement"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => removeListItem("requirements", index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addListItem("requirements")}
                    className="text-maroon hover:text-maroon/80 font-medium"
                  >
                    + Add Requirement
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Benefits
                </label>
                <div className="space-y-3">
                  {formData.benefits.map((benefit, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={benefit}
                        onChange={(e) =>
                          updateListItem("benefits", index, e.target.value)
                        }
                        maxLength={60}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                        placeholder="Enter benefit"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => removeListItem("benefits", index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addListItem("benefits")}
                    className="text-maroon hover:text-maroon/80 font-medium"
                  >
                    + Add Benefit
                  </button>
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
                  {editingService ? "Update Service" : "Add Service"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
