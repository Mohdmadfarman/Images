import React, { useContext, useState } from 'react';
import { Context } from '../context_Api/Context_item';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackSharp } from "react-icons/io5";

function Orderplace() {
    const navigate = useNavigate();
    const [form, setForm] = useState(false);
    const [roller, setRoller] = useState(false);
    const [final, setFinal] = useState(false);

    const { price } = useContext(Context);
    console.log(price);

    function loader() {
        setRoller(true);
        setTimeout(() => {
            setRoller(false);
            setFinal(true);
        }, 4000);
    }

    function handler(e) {
        e.preventDefault();
        setForm(true);
    }

    return (
        <div className="flex w-full p-5 justify-around">
            {/* Back Button */}
            <p>
                <IoArrowBackSharp className="text-2xl cursor-pointer" onClick={() => navigate('/card')} />
            </p>

            {/* Form Section */}
            <div className="w-[50%]">
                <form
                    className="flex flex-col border rounded-lg bg-[#9eadb3] p-7"
                    onSubmit={handler}
                >
                    <label htmlFor="name">Enter Name:</label>
                    <input type="text" id="name" name="name" required />

                    <label htmlFor="street">Enter Street No:</label>
                    <input type="text" id="street" name="street" required />

                    <label htmlFor="address">Enter Permanent Address:</label>
                    <input type="text" id="address" name="address" required />

                    <label htmlFor="email">Enter Mail:</label>
                    <input type="email" id="email" name="email" required />

                    <label htmlFor="contact">Enter Contact Number:</label>
                    <input type="tel" id="contact" name="contact" required />

                    <label htmlFor="query">Write Query:</label>
                    <textarea id="query" name="query" required></textarea>

                    <div className="flex items-center">
                        <input type="checkbox" id="terms" name="terms" required />
                        <label htmlFor="terms" className="ml-2">
                            All terms & conditions are accepted here
                        </label>
                    </div>

                    <button className="bg-blue-700 m-4 p-2 text-white rounded-md" type="submit">
                        {form ? 'Saved' : 'Save'}
                    </button>
                </form>
            </div>

            {/* Promo Code & Order Summary */}
            <div className="w-[40%]">
                <h1 className="m-2">If you have a promo code, enter it here</h1>
                <input className="p-2 w-full rounded-sm m-2" type="text" placeholder="Promo code" />
                <button className="bg-black text-white w-full p-2 m-2 rounded-sm">
                    Submit
                </button>

                {/* Cart Totals */}
                <h1 className="mt-6 text-xl font-semibold mb-3">Cart totals</h1>
                <div className="flex w-full justify-between">
                    <h2>Subtotal</h2>
                    <h1>${price}</h1>
                </div>
                <div className="w-full bg-slate-600 h-[1px] m-2"></div>
                <div className="flex w-full justify-between">
                    <h2>Delivery Fee</h2>
                    <h1>$2</h1>
                </div>
                <div className="w-full bg-slate-600 h-[1px] m-2"></div>
                <div className="flex w-full justify-between">
                    <h2>Total</h2>
                    <h1>${price > 0 ? price + 2 : price}</h1>
                </div>
                <div className="w-full bg-slate-600 h-[1px] m-2"></div>

                {/* Order Button */}
                {form && (
                    <div className="mt-4">
                        <button className="bg-orange-700 text-white p-2 rounded-md" onClick={loader}>
                            Place Order
                        </button>
                    </div>
                )}

                {/* No Items in Cart */}
                {price === 0 && (
                    <>
                        <h1 className="text-red-500 mt-4">No items in the cart</h1>
                        <button
                            className="m-5 bg-orange-700 p-2 rounded-md text-white"
                            onClick={() => navigate('/')}
                        >
                            Click here to add items to cart
                        </button>
                    </>
                )}

                {/* Loader and Success Message */}
                {roller && <span className="loader"></span>}
                {final && <h1 className="text-xl text-[blue] mt-4">Your order was successful!</h1>}
            </div>
        </div>
    );
}

export default Orderplace;
