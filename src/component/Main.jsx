import React, { useContext } from "react";
import { FaArrowDown } from "react-icons/fa";
import { FcLike } from "react-icons/fc";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Context } from "../context_Api/Context_item";

function Main({ data }) {
  const { add } = useContext(Context);

  const boxVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 10 },
  };

  const notify = () => {
    toast.success("Liked ❤️");
  };

  return (
    <div className="w-full h-max bg-[#908a8ae0] py-8 px-4 grid grid-cols-1 tablet:grid-cols-2 custom-lg:grid-cols-3 desktop:grid-cols-4 gap-7">
      <ToastContainer position="top-right" />
      
      {data.map((i, index) => (
        <motion.div
          key={index}
          variants={boxVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7 }}
          className="relative bg-[#46434375] rounded-lg shadow-lg p-2 max-w-xs mx-auto hover:rounded-none duration-300"
        >
          {/* Like Button */}
          <h1 className="absolute right-3 top-2 text-2xl cursor-pointer" onClick={notify}>
            <FcLike />
          </h1>

          {/* Image */}
          <img className="rounded-md w-full  object-cover hover:rounded-none duration-200" src={i.src.medium} alt="Preview" />

          {/* Buttons Container */}
          <div className="flex flex-col tablet:flex-row justify-between items-center mt-4 gap-y-4">
            {/* Add to Cart */}
            <button
              onClick={() => add(i)}
              className="text-black bg-[#ea7fed] px-4 py-1 rounded-md text-sm tablet:text-base laptop:text-lg font-semibold shadow-md transition hover:bg-[#d065c0]"
            >
              Add to Cart
            </button>

            {/* Download Button */}
            <a
              href={i.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-[#2d542d] text-white px-2 ml-2 py-1 rounded-md text-sm tablet:text-base laptop:text-lg shadow-md transition hover:bg-[#1d3a1d]"
            >
              <FaArrowDown className="mr-2" />
              Download
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Main;
