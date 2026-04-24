import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Users, Calendar, BookOpen, IndianRupee } from "lucide-react";
import { dashboard } from "../../services/services";

interface DashboardData {
  label: string;
  value: number;
  icon: string;
}

export function AdminDashboard() {
  const [dashboards, setDashboards] = useState<DashboardData[]>([]);

  const fetchDashboard = async () => {
    try {
      const response: any = await dashboard();
      setDashboards(response.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to fetch data");
    }
  };
  useEffect(() => {
    fetchDashboard();
  }, []);

  useEffect(() => {
    console.log("Updated Dashboards:", dashboards);
  }, [dashboards]);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Here's what's happening at the temple today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboards.length > 0 ? (
          dashboards.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-gray-600" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                {item.value}
              </h3>
              <p className="text-gray-600">{item.label}</p>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-600">Loading dashboard data...</p>
        )}
      </div>
    </>
  );
}
