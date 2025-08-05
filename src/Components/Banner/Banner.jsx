import React from 'react';

const Banner = () => {
    return (
        <div style={{backgroundImage:`url("/Banner-min.jpg")`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover"
        }}>
            <div className="h-[640px]">
                <div className="pt-[220px] pl-[100px] pb-[120px]">
                    <h1 className="font-semibold text-5xl text-[#FFFFFF] pb-4">Bid on Unique Items from<br></br>Around the World</h1>

                    <p className="text-2xl font-light text-[#FFFFFF] pb-5">Discover rare collectibles, luxury goods, and vintage<br></br> treasures in our curated auctions</p>

                    <button className="font-medium text-lg text-[#010000] py-2 px-5 bg-white rounded-3xl">Explore Auctions</button>

                </div>
            </div>
        </div>
    );
};

export default Banner;