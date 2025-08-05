import React from 'react';

import TR from '../Tr/TR';


const Aucton = ({ auctionData, handleFavoritesItems, items}) => {


    return (
        <div>

            <div className="overflow-x-auto rounded-box border border-black bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr className="border-b border-black">
                            <th>Items</th>
                            <th></th>
                            <th>Current Bid</th>
                            <th>Time Left</th>
                            <th>Bid Now</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            auctionData.map(aucton =><TR aucton={aucton}  handleFavoritesItems={ handleFavoritesItems} items={items}></TR>)
                        }

                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default Aucton;

// npm i react-toastify