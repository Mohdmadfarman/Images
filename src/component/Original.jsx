import { useEffect, useState } from "react";
import { createClient } from "pexels";
import "../App.css";

import Main from "../component/Main";
import Not from "../component/Not";
import Footer from "../component/Footer";
import Shimmer from "../component/Shimmer";
import Offnet from "../component/Offnet";
import Navbar from "../component/Navbar";

function Original() {
  // internet logic
  const [net, setnet] = useState(navigator.onLine);
  function internet() {
    setnet(navigator.onLine);
  }
  window.addEventListener("online", internet);
  window.addEventListener("offline", internet);

  // states
  const [data, setdata] = useState([]);
  const [cat, setcat] = useState("Nature");
  const [shimmer, setshimmer] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 300; // ✅ Pexels per_page

  // API
  const client = createClient("slyBv76iGiJH0vM6Fds5VvgqlOkIJCLmpBouH8GLSVPXoStTlpJb0QKO");
  const query = cat;

  function getvalue(d) {
    setcat(d);
    setCurrentPage(1); // reset to first page
  }

  // Fetch from Pexels with pagination
  useEffect(() => {
    setshimmer(true);

    client.photos
      .search({ query, per_page: itemsPerPage, page: currentPage })
      .then((res) => {
        console.log(res);
        setdata(res.photos);
        setTotalPages(Math.ceil(res.total_results / itemsPerPage)); // calculate pages
        setshimmer(false);
      })
      .catch((err) => {
        console.error(err);
        setshimmer(false);
      });
  }, [cat, currentPage]);

  return (
    <>
      {!net ? (
        <Offnet />
      ) : (
        <>
          <Navbar getvalue={getvalue} />
          {shimmer ? (
            <Shimmer />
          ) : (
            <>
              <div className="w-full h-[70px]"></div>
              {data.length > 0 ? <Main data={data} /> : <Not />}

              {/* Pagination Controls */}
              {data.length > 0 && (
                <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                    className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                  >
                    Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 rounded ${
                        currentPage === i + 1
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}

              <div className="flex items-center w-full justify-center flex-col mt-10">
                <h1 className="text-2xl font-semibold mb-3 mt-2 text-white">
                  All About Me
                </h1>
                <div
                  className="w-[76%] h-[3px] bg-gradient-to-r from-transparent via-white to-transparent"
                  style={{
                    backgroundSize: "200% 100%",
                    animation: "slide 2s linear infinite",
                  }}
                ></div>
              </div>
              <Footer />
            </>
          )}
        </>
      )}
    </>
  );
}

export default Original;
