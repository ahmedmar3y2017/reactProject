import React from "react";
import { FaSearch } from "react-icons/fa";

const DropDown = ({
  dropDownValues,
  orderBy,
  orderByHandler,
  sortBy,
  sortByHandler,
}) => {
  return (
    <>
      <select
        className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={sortBy}
        onChange={(e) => sortByHandler(e.target.value)}
      >
        <option value="">Sort by</option>

        {dropDownValues.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>

      <select
        className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={orderBy}
        onChange={(e) => orderByHandler(e.target.value)}
      >
        <option value="asc">asc</option>
        <option value="desc">desc</option>
      </select>
    </>
  );
};
const Search = ({
  dropDownValues,
  query,
  setQuery,
  orderBy,
  orderByHandler,
  sortBy,
  sortByHandler,
}) => {
  return (
    <div className="p-6  bg-gray-100 flex flex-col items-center space-y-6">
      {/* Search & Sort */}
      <div className="flex space-x-4 w-full max-w-md">
        <div className="flex items-center w-full bg-white rounded-md shadow-sm border border-gray-300 px-3">
          <FaSearch className="text-gray-400 w-4 h-4 mr-2" />
          <input
            type="text"
            placeholder="Search by Pet Name"
            className="w-full p-2 focus:outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <DropDown
          dropDownValues={dropDownValues}
          orderBy={orderBy}
          orderByHandler={orderByHandler}
          sortBy={sortBy}
          sortByHandler={sortByHandler}
        />
      </div>
    </div>
  );
};

export default Search;
