import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Clock,
  Bell,
  Sun,
  Moon,
  Star,
  Sparkles
} from "lucide-react";
import toast from "react-hot-toast";
import {
  getAllTempleTiming,
  createTempleTiming,
  updateTempleTiming,
  deleteTempleTimingById,
  updateTempleTimingStatus
} from "../../services/services";
import confirmToast from "../../components/admin/ConfirmBox";
import TempleTimingForm from "../../components/admin/TempleTimingForm";
import { TempleTiming, TempleTimingFormData } from "../../interfaces";

const iconMap: Record<string, any> = {
  Bell,
  Sun,
  Moon,
  Star,
  Sparkles
};

export function AdminTempleTiming() {
  const [timings, setTimings] = useState<TempleTiming[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTiming, setEditingTiming] = useState<TempleTiming | null>(null);
  const [formData, setFormData] = useState<TempleTimingFormData>({
    ritual: "",
    ritual_in_tamil: "",
    time: "",
    description: "",
    icon: "Bell"
  });

  const fetchTimings = async () => {
    try {
      const response = await getAllTempleTiming();
      setTimings(response.data.data.timings);
    } catch (error: any) {
      setTimings([]);
      toast.error(error.response?.data?.message || "Failed to fetch timings");
    }
  };

  const filteredTimings = timings.filter(
    (t) =>
      t.ritual.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.ritual_in_tamil.includes(searchTerm) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (timing?: TempleTiming) => {
    if (timing) {
      setEditingTiming(timing);
      setFormData({
        ritual: timing.ritual,
        ritual_in_tamil: timing.ritual_in_tamil,
        time: timing.time,
        description: timing.description,
        icon: timing.icon || "Bell"
      });
    } else {
      setEditingTiming(null);
      setFormData({
        ritual: "",
        ritual_in_tamil: "",
        time: "",
        description: "",
        icon: "Bell"
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTiming) {
        const response = await updateTempleTiming({
          timing_id: editingTiming.id,
          ...formData
        });
        toast.success(response.data.message);
      } else {
        const response = await createTempleTiming(formData);
        toast.success(response.data.message);
      }
      fetchTimings();
      setIsModalOpen(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const toggleStatus = async (id: number) => {
    confirmToast("Are you sure you want to change status?", async () => {
      try {
        const timing = timings.find((t) => t.id === id);
        if (!timing) return;
        const newStatus = timing.status === "active" ? "inactive" : "active";
        const response = await updateTempleTimingStatus({
          timing_id: id,
          status: newStatus
        });
        toast.success(response.data.message);
        fetchTimings();
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Failed to update status");
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this timing?")) {
      try {
        const response = await deleteTempleTimingById(id);
        toast.success(response.data.message);
        fetchTimings();
      } catch (error: any) {
        toast.error(error.response?.data?.message || "Failed to delete timing");
      }
    }
  };

  useEffect(() => {
    fetchTimings();
  }, []);

  return (
    <>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
            Temple Timings & Rituals
          </h1>
          <p className="text-gray-600">Manage daily temple rituals and opening times</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-maroon text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-maroon/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Timing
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
              placeholder="Search rituals..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredTimings.map((timing) => {
            const Icon = iconMap[timing.icon || "Bell"] || Bell;
            return (
              <motion.div
                key={timing.id}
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
                          {timing.ritual}
                        </h3>
                        <p className="tamil-text text-maroon">
                          {timing.ritual_in_tamil}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleStatus(timing.id)}
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        timing.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {timing.status.charAt(0).toUpperCase() + timing.status.slice(1)}
                    </button>
                  </div>

                  <p className="text-gray-600 mb-4">{timing.description}</p>

                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{timing.time}</span>
                  </div>

                  <div className="flex justify-end gap-2 mt-6">
                    <button
                      onClick={() => handleOpenModal(timing)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(timing.id)}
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

      {isModalOpen && (
        <TempleTimingForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          setIsModalOpen={setIsModalOpen}
          editingTiming={editingTiming}
        />
      )}
    </>
  );
}
