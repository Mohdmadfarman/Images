import React, { useContext } from 'react';
import { Context } from '../context_Api/Context_item';
import { IoMdHome } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function Cards() {
    const { store, del, total_price, price } = useContext(Context);
    total_price();
    console.log('Cart Items:', store);

    const navigate = useNavigate();

    const home = () => navigate("/");
    const order = () => navigate('/orderplace');

    return (
        <div className="flex flex-col w-full p-4">
            {/* Top Section */}
            <div className="flex items-center w-full justify-between">
                <button onClick={home} className="text-3xl p-2">
                    <IoMdHome />
                </button>

                {price > 0 && (
                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
                        <h1 className="text-lg sm:text-xl font-semibold text-blue-700 bg-white px-4 py-2 rounded-md shadow-md">
                            Total Price: ${price}
                        </h1>
                        <button 
                            onClick={order} 
                            className="bg-[#24404c] px-4 py-2 rounded-lg text-white font-semibold transition-all duration-300 hover:rounded-none"
                        >
                            Click to Buy
                        </button>
                    </div>
                )}
            </div>

            {/* Cart Items Section */}
            {store.length > 0 ? (
                <div className="flex flex-col items-center w-full mt-4">
                    {store.map((item, index) => (
                        <div 
                            key={index} 
                            className="w-full h-[180px] sm:w-[80%] bg-orange-400 flex flex-col sm:flex-row justify-between items-center p-4 rounded-md shadow-lg my-2"
                        >
                            {/* Image */}
                            <img 
                                src={item.src.medium} 
                                alt="Product" 
                                className="h-[80px] w-[100px] sm:w-[150px] rounded-md"
                            />
                            
                            {/* Price */}
                            <h1 className="text-lg font-semibold text-gray-900 mt-2 sm:mt-0">
                                Price: ${Math.round(item.height / 10)}
                            </h1>

                            {/* Delete Button */}
                            <button 
                                onClick={() => del(item.id)} 
                                className="text-3xl text-red-600 hover:text-red-800 transition-all"
                            >
                                <MdDeleteForever />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex w-full h-[50vh] items-center justify-center text-xl sm:text-2xl font-semibold text-red-700">
                    No Data Available
                </div>
            )}
        </div>
    );
}

export default Cards;
