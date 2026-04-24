import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  X,
  Save
} from "lucide-react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import {
  getAllFestival,
  createFestival,
  updateFestival,
  deleteFestivalById,
  getFestivalType
} from "../../services/services";

interface Festival {
  id: string;
  name: string;
  name_in_tamil: string;
  date: string;
  time: string;
  description: string;
  location: string;
  type: string;
  activities: string[];
}

interface FestivalFormData {
  name: string;
  name_in_tamil: string;
  date: string;
  time: string;
  description: string;
  location: string;
  type: string;
  activities: string[];
}

export function AdminFestivalCalendar() {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFestival, setEditingFestival] = useState<Festival | null>(null);
  const [festivalTypes, setFestivalTypes] = useState<
    { key: string; label: string }[]
  >([]);
  const [formData, setFormData] = useState<FestivalFormData>({
    name: "",
    name_in_tamil: "",
    date: "",
    time: "",
    description: "",
    location: "",
    type: "minor-festival",
    activities: [""]
  });

  const formatDateForInput = (dateString: string) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";

    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  const formatFestivalType = (type: string) => {
    return type
      .split("-") // ["major", "festival"]
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "); // "Major Festival"
  };

  const fetchCalender = async () => {
    try {
      const response = await getAllFestival();
      const festivalArray = response?.data?.data?.festival || [];
      setFestivals(festivalArray);
      console.log("Festival Array:", festivalArray);
    } catch (error: any) {
      toast.error(error.response.data.message);
      setFestivals([]);
    }
  };

  // Get All Festival Service Type
  const fetchFestivalTypes = async () => {
    try {
      const response = await getFestivalType();
      setFestivalTypes(response.data.data);
      console.log(response.data.data);
    } catch (error: any) {
      setFestivalTypes([]);
      toast.error(error.response.data.message);
    }
  };

  const filteredFestivals = Array.isArray(festivals)
    ? festivals.filter(
        (festival) =>
          festival.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          festival.name_in_tamil?.includes(searchTerm) ||
          festival.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleOpenModal = (festival?: Festival) => {
    if (festival) {
      setEditingFestival(festival);
      setFormData({
        name: festival.name,
        name_in_tamil: festival.name_in_tamil,
        date: formatDateForInput(festival.date),
        time: festival.time,
        description: festival.description,
        location: festival.location,
        type: festival.type,
        activities: festival.activities
      });
    } else {
      setEditingFestival(null);
      setFormData({
        name: "",
        name_in_tamil: "",
        date: "",
        time: "",
        description: "",
        location: "",
        type: "minor-festival",
        activities: [""]
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const updatedCalender = {
      ...formData
    };
    try {
      if (editingFestival) {
        const updatePayload = {
          festival_id: Number(editingFestival.id),
          ...updatedCalender
        };
        const response = await updateFestival(updatePayload);
        if (response.data.success) {
          fetchCalender();
        }
        toast.success(response.data.message);
      } else {
        const createDatas = {
          ...updatedCalender,
          status: "active"
        };
        const response = await createFestival(createDatas);
        if (response.data.success) {
          fetchCalender();
        }
        toast.success(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
    setIsModalOpen(false);
  };

  const deleteFestival = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this festival?")) {
      try {
        const response = await deleteFestivalById(id);
        if (response.data.success) {
          fetchCalender();
        }
      } catch (error: any) {
        toast.error(error.response.data.message);
      }
    }
  };

  const addActivity = () => {
    setFormData({
      ...formData,
      activities: [...formData.activities, ""]
    });
  };

  const removeActivity = (index: number) => {
    setFormData({
      ...formData,
      activities: formData.activities.filter((_, i) => i !== index)
    });
  };

  const updateActivity = (index: number, value: string) => {
    const newActivities = [...formData.activities];
    newActivities[index] = value;
    setFormData({
      ...formData,
      activities: newActivities
    });
  };

  useEffect(() => {
    fetchCalender();
    fetchFestivalTypes();
  }, []);

  return (
    <>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
            Festival Calendar
          </h1>
          <p className="text-gray-600">
            Manage temple festivals and auspicious dates
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-maroon text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-maroon/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Festival
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar View */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <Calendar
            onChange={() => setSelectedDate(selectedDate)}
            value={selectedDate}
            className="w-full"
            tileClassName={({ date }) => {
              const hasEvent = festivals.some(
                (festival) =>
                  new Date(festival.date).toDateString() === date.toDateString()
              );
              return hasEvent ? "bg-maroon/10 text-maroon font-bold" : "";
            }}
          />
        </div>

        {/* Festivals List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search festivals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              />
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredFestivals.map((festival) => (
              <div key={festival.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {festival.name}
                    </h3>
                    <p className="tamil-text text-maroon">
                      {festival.name_in_tamil}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        festival.type === "major-festival"
                          ? "bg-maroon/10 text-maroon"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {formatFestivalType(festival.type)}
                    </span>
                    <button
                      onClick={() => handleOpenModal(festival)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteFestival(Number(festival.id))}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{formatDate(festival.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{festival.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{festival.location}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">{festival.description}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Activities:
                  </h4>
                  <ul className="list-disc list-inside space-y-1">
                    {festival.activities.map((activity, index) => (
                      <li key={index} className="text-gray-600">
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Festival Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-poppins font-bold text-gray-800">
                {editingFestival ? "Edit Festival" : "Add New Festival"}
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
                  Festival Name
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Time
                  </label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                    placeholder="e.g., 6:00 AM - 12:00 PM"
                    required
                  />
                </div>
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
                  Location
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  maxLength={150}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Festival Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as any
                    })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                  required
                >
                  {festivalTypes.map((type) => (
                    <option key={type.key} value={type.key}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Activities
                </label>
                <div className="space-y-3">
                  {formData.activities.map((activity, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={activity}
                        onChange={(e) => updateActivity(index, e.target.value)}
                        maxLength={60}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                        placeholder="Enter activity"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => removeActivity(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addActivity}
                    className="text-maroon hover:text-maroon/80 font-medium"
                  >
                    + Add Activity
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
                  {editingFestival ? "Update Festival" : "Add Festival"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
