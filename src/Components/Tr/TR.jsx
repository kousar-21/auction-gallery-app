import React from 'react';
import { FaHeart } from "react-icons/fa";

const TR = ({aucton, items, handleFavoritesItems}) => {
    const colorDisable = items.some(item => item.id === aucton.id);
    return (
        <tr key={aucton.id} className="border-b border-black">
            <td><div className="">
                <img className="h-20 w-20 border border-[#0E2954] rounded-lg" src={aucton.image} alt="" />
            </div></td>
            <td className="text-lg text-[#0E2954]">{aucton.title}</td>
            <td className="text-lg font-medium text-[#0E2954]">${aucton.currentBidPrice}</td>
            <td className="text-lg font-medium text-[#0E2954]">{aucton.timeLeft}</td>
            <td>
                <button onClick={() => handleFavoritesItems(aucton, aucton.id)} disabled={colorDisable} className={`${colorDisable ? "text-red-500 cursor-not-allowed" : ""}`}>
                    <FaHeart size={25} />
                </button>
            </td>
        </tr>
    );
};

export default TR;