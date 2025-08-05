import React from 'react';

const Favorites = ({ item, handleRemoveBtn }) => {
    // console.log(item)
    const { id, image, title, currentBidPrice, bidsCount } = item;
    return (
        <div className="border border-2 border-black rounded-lg mx-3 mb-3">
            <div className="flex gap-5 p-3">
                <div className="flex justify-center items-center">
                    <img className="w-[80px] h-[80px] border border-2 border-black rounded-lg" src={image} alt="" />
                </div>
                <div className="flex gap-6">
                    <div className="text-left">
                        <h3 className="text-lg text-[#0E2954] mb-3">{title}</h3>
                        <p className="text-sm text-[#0E2954] mb-2">${currentBidPrice}</p>
                        <p className="text-sm text-[#0E2954]">Bids: {bidsCount}</p>
                    </div>
                    <div className="flex justify-center items-center">
                        <button onClick={()=>handleRemoveBtn(id, currentBidPrice)} className="p-3">
                            <p className="text-lg p-2 rounded-md hover:bg-[#b3dee2]">x</p>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Favorites;