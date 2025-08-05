import React from 'react';

const Footer = () => {
    return (
        <div>
            <div className="bg-white py-24">
                <div className="flex-1 text-center mb-2">
                    <p className="text-3xl text-blue-500">Auction<span className='font-bold text-orange-300'>Gallery</span></p>
                </div>
                <div className="flex justify-center items-center gap-5 mb-4">
                    <p className="text-2xl text-[#000000]">Bid.</p>
                    <p className="text-2xl text-[#000000]">Win.</p>
                    <p className="text-2xl text-[#000000]">Own.</p>
                </div>
                <div className="flex justify-center items-center gap-7 mb-6">
                    <p className="text-lg text-[#000000]">Home</p>
                    <p className="text-lg text-[#000000]">Auctions</p>
                    <p className="text-lg text-[#000000]">Categories</p>
                    <p className="text-lg text-[#000000]">How to works</p>
                </div>
                <div className='text-center'>
                    <p className="text-lg text-[#000000]">© 2025 AuctionHub. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;