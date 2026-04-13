import React, { useState } from "react";

function Signup() {

    const [formdata, setformdata] = useState({
        name: "",
        email: "",
        mobile: "",
        password: ""
    });

    function inputhandler(e) {
        const { name, value } = e.target;

        setformdata((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function submitHandler(e) {
        e.preventDefault();
        console.log(formdata);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200">
            
            {/* Card */}
            <div className="w-[380px] bg-white p-6 shadow-xl">

                {/* Close Icon */}
                <div className="text-xl cursor-pointer mb-4">✕</div>

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold">Sign up</h2>
                        <p className="text-sm mt-1">
                            or <span className="text-orange-500 font-medium cursor-pointer">login to your account</span>
                        </p>
                        <div className="w-6 h-[2px] bg-black mt-3"></div>
                    </div>

                    {/* Image */}
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
                        alt="food"
                        className="w-16 h-16 rounded-full"
                    />
                </div>

                {/* Form */}
                <form onSubmit={submitHandler}>

                    {/* Phone */}
                    <input
                        type="text"
                        name="mobile"
                        value={formdata.mobile}
                        onChange={inputhandler}
                        placeholder="Phone number"
                        className="w-full border px-4 py-4 text-sm outline-none"
                    />

                    {/* Name */}
                    <input
                        type="text"
                        name="name"
                        value={formdata.name}
                        onChange={inputhandler}
                        placeholder="Name"
                        className="w-full border-l border-r border-b px-4 py-4 text-sm outline-none"
                    />

                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        value={formdata.email}
                        onChange={inputhandler}
                        placeholder="Email"
                        className="w-full border-l border-r border-b px-4 py-4 text-sm outline-none"
                    />

                    {/* Referral */}
                    <p className="text-blue-500 text-sm mt-4 cursor-pointer">
                        Have a referral code?
                    </p>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full bg-orange-500 text-white py-3 mt-4 font-bold hover:bg-orange-600 transition"
                    >
                        CONTINUE
                    </button>

                    {/* Terms */}
                    <p className="text-xs text-gray-600 mt-3">
                        By creating an account, I accept the{" "}
                        <span className="font-semibold text-black cursor-pointer">
                            Terms & Conditions
                        </span>{" "}
                        &{" "}
                        <span className="font-semibold text-black cursor-pointer">
                            Privacy Policy
                        </span>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Signup;