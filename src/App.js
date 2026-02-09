import "./App.css";
import AddAppointment from "./components/AddAppointment/AddAppointment";
import Search from "./components/Search/Search";
import appointmentlist from "./data.json";
import AppointmentCard from "./components/AppointmentCard/AppointmentCard";

import React, { useState, useEffect, useCallback, use } from "react";

function App() {
  const [dropDownValues, setDropDownValues] = useState([]);
  const [appointmentData, setAppointmentData] = React.useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState(dropDownValues[0] || "petName");
  const [orderBy, setOrderBy] = useState("asc");

  const [appointment, setAppointment] = useState({
    petName: "",
    ownerName: "",
    aptNotes: "",
    aptDate: "",
  });
  const filteredAppointmentData = appointmentData
    .filter(
      (apt) =>
        apt.petName.toLowerCase().includes(query.toLowerCase()) ||
        apt.ownerName.toLowerCase().includes(query.toLowerCase()) ||
        apt.aptNotes.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => {
      if (orderBy === "asc") {
        return a[sortBy].localeCompare(b[sortBy]);
      } else {
        return b[sortBy].localeCompare(a[sortBy]);
      }
    });

  const searchhandler = (value) => {
    setQuery(value);
  };

  // use callback to get from json file or server HTTP request ot GraphQL query
  const fetchAppointmentData = useCallback(() => {
    fetch("/data.json")
      .then((response) => response.json())
      .then((data) => {
        setAppointmentData(data);
        setDropDownValues(
          Object.keys(data?.[0] || {}).filter((key) => key !== "id"),
        );
        setAppointment(data?.[0] || {}); // set initial appointment state to the first item in the data array or an empty object if data is empty
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // use effect to call the fetch function when the component mounts
  useEffect(() => {
    fetchAppointmentData();
  }, [fetchAppointmentData]);

  const deleteAppointment = (id) => {
    setAppointmentData((prevApts) => prevApts.filter((apt) => apt.id !== id));
  };

  // order and sort handlers
  const orderByHandler = (value) => {
    setOrderBy(value);

    console.log(value);
  };
  const sortByHandler = (value) => {
    setSortBy(value);
    console.log(value);
  };

  // change listener on appointment state to log the new appointment data when it changes
  useEffect(() => {
    console.log("New ", appointment);
  }, [appointment]);

  const addHandler = () => {
    // get max id from appointment data and add 1 to it for the new appointment id
    const newId =
      appointmentData.length > 0
        ? Math.max(...appointmentData.map((apt) => apt.id)) + 1
        : 1;

    setAppointmentData((prev) => [...prev, { ...appointment, id: newId }]);
  };
  return (
    <div>
      <AddAppointment
        appointment={appointment}
        setAppointment={setAppointment}
        addHandler={addHandler}
      />
      <Search
        query={query}
        setQuery={searchhandler}
        // dropDownValues={Object.keys(appointmentlist?.[0] || {}).filter(
        //   (key) => key !== "id",
        // )}
        dropDownValues={dropDownValues}
        orderBy={orderBy}
        orderByHandler={orderByHandler}
        sortBy={sortBy}
        sortByHandler={sortByHandler}
      />
      <ul className="p-6 bg-gray-100 flex flex-col items-center space-y-6">
        {filteredAppointmentData.map((apt) => (
          <AppointmentCard
            key={apt.id}
            apt={apt}
            onDelete={deleteAppointment}
          ></AppointmentCard>
        ))}
      </ul>
    </div>
  );
}

export default App;
