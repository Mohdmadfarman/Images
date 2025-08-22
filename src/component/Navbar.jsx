import React, { useContext, useState } from "react";
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BiSolidCartAdd } from "react-icons/bi";
import { Context } from "../context_Api/Context_item";
import { useNavigate } from "react-router-dom";

function Navbar({ getvalue }) {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const { store } = useContext(Context);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = () => {
    if (!input.trim()) {
      toast.warning("Please Enter Any Category Name");
    } else {
      getvalue(input);
      setInput("");
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="w-full h-[67px] bg-white flex items-center justify-between fixed z-50 px-5 shadow-md " id="nav1">
      {/* Logo */}
      <img
        className="rounded-full w-9 h-9"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUT1kDsZ4mIZQm50b2ut6DHRNNbrrvH9ssWA&s"
        alt="Logo" id="logo"
      />

      {/* Toast Container */}
      <ToastContainer position="top-right" />

      {/* Desktop Menu */}
      <div className="hidden tablet:flex list-none gap-10">
        {["Nature", "Animation", "Abstract", "Sci-fi", "Space"].map((category) => (
          <li
            key={category}
            className="text-xl font-semibold cursor-pointer hover:text-gray-500 transition"
            onClick={() => getvalue(category.toLowerCase())}
          >
            {category}
          </li>
        ))}
      </div>

      {/* Search Bar */}
      <div  className="flex items-center bg-gray-200 rounded-md px-3">
        <input id="nav"
          className="p-1 bg-transparent focus:outline-none placeholder-black"
          type="text"
          placeholder="Enter Category Name"
          onChange={(e) => setInput(e.target.value)}
          value={input}
          onKeyDown={handleKeyDown}
        />
        <button className="p-2 text-white bg-black rounded-md" onClick={handleSearch}>
          <FaSearch />
        </button>
      </div>

      {/* Cart Button */}
      <div className="relative">
        <button onClick={() => navigate("/card")} className="text-3xl">
          <BiSolidCartAdd />
        </button>
        {store.length > 0 && (
          <div className="absolute bottom-5 left-6 h-5 w-5 flex items-center justify-center bg-red-500 text-white text-xs rounded-full">
            {store.length}
          </div>
        )}
      </div>

      {/* Hamburger Menu for Mobile */}
      <div className="tablet:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-3xl">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-[67px] left-0 w-full bg-white shadow-md flex flex-col items-center py-5 tablet:hidden">
          {["Nature", "Animation", "Abstract", "Sci-fi", "Space"].map((category) => (
            <li
              key={category}
              className="text-lg font-semibold cursor-pointer py-2 hover:text-gray-500 transition"
              onClick={() => {
                getvalue(category.toLowerCase());
                setMenuOpen(false);
              }}
            >
              {category}
            </li>
          ))}
        </div>
      )}
    </div>
  );
}

export default Navbar;
