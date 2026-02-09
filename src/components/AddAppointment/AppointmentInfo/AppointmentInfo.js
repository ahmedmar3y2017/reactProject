import React from "react";

const AppointmentInfo = ({ appointment, setAppointment, addHandler }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formSubmitHandler = (e) => {
    e.preventDefault();
    addHandler();
  };
  return (
    <form
      onSubmit={formSubmitHandler}
      className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
    >
      <input
        value={appointment.petName}
        onChange={handleChange}
        type="text"
        name="petName"
        placeholder="Pet Name"
        className="w-full p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        value={appointment.ownerName}
        onChange={handleChange}
        type="text"
        name="ownerName"
        placeholder="Owner Name"
        className="w-full p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <input
        value={appointment.aptNotes}
        onChange={handleChange}
        type="text"
        name="aptNotes"
        placeholder="Notes"
        className="w-full p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      <input
        value={appointment.aptDate}
        onChange={handleChange}
        type="datetime-local"
        name="aptDate"
        className="w-full p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
      />

      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition-colors"
      >
        Add Appointment
      </button>
    </form>
  );
};

export default AppointmentInfo;
