import React from "react";
import { FaUser, FaCalendarAlt, FaStickyNote } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

function AppointmentCard({ apt, onDelete }) {
  return (
    <li key={apt.id}>
      <div className="relative max-w-sm w-full bg-white shadow-lg rounded-xl p-6 mx-auto my-4 border border-gray-200 hover:shadow-xl transition-shadow duration-300">
        <button
          className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition"
          onClick={() => onDelete(apt.id)}
        >
          <FaTrash size={18} />
        </button>{" "}
        {/* Header */}
        <div className="flex items-center mb-4">
          <FaUser className="text-blue-500 w-6 h-6 mr-2" />
          <h2 className="text-xl font-semibold text-gray-800">{apt.petName}</h2>
        </div>
        {/* Owner */}
        <div className="flex items-center mb-2">
          <FaUser className="text-green-500 w-5 h-5 mr-2" />
          <span className="text-gray-700">{apt.ownerName}</span>
        </div>
        {/* Notes */}
        <div className="flex items-start mb-2">
          <FaStickyNote className="text-yellow-500 w-5 h-5 mr-2 mt-1" />
          <p className="text-gray-600">{apt.aptNotes}</p>
        </div>
        {/* Date */}
        <div className="flex items-center">
          <FaCalendarAlt className="text-red-500 w-5 h-5 mr-2" />
          <span className="text-gray-700">{apt.aptDate}</span>
        </div>
      </div>
    </li>
  );
}

export default AppointmentCard;
