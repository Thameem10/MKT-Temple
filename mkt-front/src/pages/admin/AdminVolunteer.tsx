import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Mail, MessageSquare, User } from "lucide-react";
import toast from "react-hot-toast";
import { getAllVolunteer } from "../../services/services";

interface VolunteerItem {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  phone_no: string;
}

export default function AdminVolunteer() {
  const [volunteers, setVolunteers] = useState<VolunteerItem[]>([]);

  const fetchVolunteers = async () => {
    try {
      const response = await getAllVolunteer();
      setVolunteers(response.data.data.volunteer || []);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to load volunteers"
      );
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
          Volunteer Requests
        </h1>
        <p className="text-gray-600">People who want to volunteer</p>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-poppins font-bold text-gray-800">
            Volunteer Submissions
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm">
                <th className="p-3 w-[15%]">Name</th>
                <th className="p-3 w-[20%]">Email</th>
                <th className="p-3 w-[15%]">Phone no</th>
                <th className="p-3 w-[20%]">Subject</th>
                <th className="p-3 w-[30%]">Message</th>
              </tr>
            </thead>

            <tbody>
              {volunteers.length > 0 ? (
                volunteers.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    {/* Name */}
                    <td className="p-3 font-medium text-gray-800 break-words whitespace-normal">
                      {item.name}
                    </td>

                    {/* Email */}
                    <td className="p-3 text-gray-600 break-words whitespace-normal">
                      {item.email}
                    </td>

                    {/* Phone */}
                    <td className="p-3 text-gray-600 break-words whitespace-normal">
                      {item.phone_no}
                    </td>

                    {/* Subject */}
                    <td className="p-3 text-gray-700 font-medium break-words whitespace-normal">
                      {item.subject}
                    </td>

                    {/* Message */}
                    <td className="p-3 text-gray-600 break-words whitespace-normal max-h-24 overflow-y-auto">
                      {item.message}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center p-6 text-gray-500 italic"
                  >
                    No volunteer messages found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </>
  );
}
