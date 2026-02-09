import React from "react";
import AppointmentInfo from "./AppointmentInfo/AppointmentInfo";
const AddAppointment = ({ appointment, setAppointment, addHandler }) => {
  const [toggleForm, setToggleForm] = React.useState(false);

  const formHandler = () => {
    setToggleForm((prev) => !prev);
  };
  return (
    <div className=" bg-gray-100 p-6 flex flex-col items-center space-y-6">
      <h2
        className="inline-block text-xl font-semibold text-white bg-blue-600 px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-md"
        onClick={formHandler}
      >
        Add New Appointment
      </h2>
      {toggleForm && (
        <AppointmentInfo
          appointment={appointment}
          setAppointment={setAppointment}
          addHandler={addHandler}
        />
      )}
    </div>
  );
};

export default AddAppointment;
