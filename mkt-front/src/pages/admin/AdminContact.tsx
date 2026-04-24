import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, User, MessageSquare } from "lucide-react";
import toast from "react-hot-toast";
import { getAllContact } from "../../services/services";

interface ContactItem {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  phone_no: string;
}

export default function AdminContact() {
  const [contacts, setContacts] = useState<ContactItem[]>([]);

  const fetchContacts = async () => {
    try {
      const response = await getAllContact();
      setContacts(response.data.data.contact || []);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to load contacts");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">
          Contact Messages
        </h1>
        <p className="text-gray-600">View messages submitted by users</p>
      </div>

      {/* Table Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Mail className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-poppins font-bold text-gray-800">
            Contact Requests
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
              {contacts.length > 0 ? (
                contacts.map((item) => (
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
                    No contact messages found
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
