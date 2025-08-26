import React, { useState } from "react";
import { HiMagnifyingGlass, HiMiniXMark } from "react-icons/hi2";

const SearchBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  function handleSearchToggle() {
    setIsOpen(!isOpen);
  }

  const [searchTerm, setSearchTerm] = useState("");
  function handleOnchange(event) {
    const handle = event.target.value;
    setSearchTerm(handle);
  }

  function handleSearch (event) {
    event.preventDefault();
    console.log(`"Search Term" : ${searchTerm}`);
    
    setIsOpen(false )
  }
  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 ${
        isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"
      }`}
    >
      {isOpen ? (
        <form
          onSubmit={handleSearch}
          className="relative flex items-center justify-center w-full"
        >
          <div className="relative w-1/2 ">
            <input
              type="text"
              onChange={handleOnchange}
              placeholder="search"
              value={searchTerm}
              className="bg-gray-100 px-4 py-2 pl-2 pr-12 rounded-lg focus:outline-none w-full"
            />
            <button
              type="submit"
              className="cursor-pointer absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 "
            >
              <HiMagnifyingGlass className="h-6 w-6" />
            </button>
          </div>
          <button
            onClick={handleSearchToggle}
            type="button"
            className="cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
          >
            <HiMiniXMark className=" h-6 w-6 " />
          </button>
        </form>
      ) : (
        <button onClick={handleSearchToggle}>
          <HiMagnifyingGlass className="cursor-pointer h-6 w-6" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
