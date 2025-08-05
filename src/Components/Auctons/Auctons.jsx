import React, { useEffect, useState } from 'react';
import Aucton from '../Aucton/Aucton';

const Auctons = ({handleFavoritesItems, colors, items}) => {
    const [auctionData, setAuctionData] = useState([])
    useEffect(()=>{
        fetch('auction.json')
        .then(res => res.json())
        .then(data=>setAuctionData(data))
    },[])
    return (
        <div>
            {/* {
                auctionData.map(aucton => <Aucton key={aucton.id} aucton={aucton}></Aucton>)
            } */}

            {/* for rap */}
            <Aucton auctionData={auctionData} handleFavoritesItems={handleFavoritesItems} items={items} colors={colors}></Aucton>
            
        </div>
    );
};

export default Auctons;