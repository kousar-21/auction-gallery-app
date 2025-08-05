import React from 'react';
import { IoIosNotificationsOutline } from "react-icons/io";

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-sky-50 grid grid-cols-3">
                {/* navbar div */}
                
                {/* left side */}
                <div className="flex-1 text-center">
                    <p className="text-3xl text-blue-500">Auction<span className='font-bold text-orange-300'>Gallery</span></p>
                </div>

                {/* center side */}
                <div className="flex justify-center items-center gap-6">
                    <p className="text-2xl text-[#000000]">Home</p>
                    <p className="text-2xl text-[#000000]">Auctions</p>
                    <p className="text-2xl text-[#000000]">Categories</p>
                    <p className="text-2xl text-[#000000]">How to works</p>
                </div>


                {/* right side */}
                <div className="flex justify-center  items-center gap-5">
                    <div className="bg-slate-200 p-2 rounded-full">
                        <div className="indicator">
                            <IoIosNotificationsOutline size={25} />
                            <span className="badge badge-sm indicator-item bg-slate-500 text-white">9</span>
                        </div>
                    </div>

                    {/* img */}
                    <div >
                        <div className="w-10 rounded-full">
                            <img className="rounded-full"
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Navbar;