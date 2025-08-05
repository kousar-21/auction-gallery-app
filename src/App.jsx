
import { useState } from 'react'
import './App.css'
import Auctons from './Components/Auctons/Auctons'
import Banner from './Components/Banner/Banner'
import Favorites from './Components/Favorites/Favorites'
import Footer from './Components/Footer/Footer'
import Navbar from './Components/Navbar/Navbar'
import { FaRegHeart } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Buttons from './Components/Buttons/Buttons'

function App() {

  const [items, setItems] = useState([]);
  const [moneys, setMoneys] = useState(0);
  const [colors, setColor] = useState(false);

  const handleFavoritesItems = (aucton) => {
    setItems([...items, aucton]);
    handleAddMoney(parseFloat(aucton.currentBidPrice));
    handleToast();
   
  }
  const handleToast = () => {
    toast.success('Congratulations! Items have been added to your favorites list.')
  }
  const handleAddMoney = (money) => {
    setMoneys(parseFloat(moneys + money))
  }


  const handleRemoveBtn = (id, currentBidPrice) => {
    const remainingItems = items.filter((favorit) => favorit.id !== id)
    // console.log(remainingItems);
    setItems(remainingItems);
    handleRemoveMoney(parseFloat(currentBidPrice));
    handleRemoveToast();
    handleRemoveDisable()
  }
  const handleRemoveMoney = (currentBidPrice) => {
    setMoneys(parseFloat(moneys - currentBidPrice))
  }
  const handleRemoveToast = () => {
    toast.warning('Items have been removed from your favorites list.')
  }
  const handleRemoveDisable = () => {
    setColor(!colors)
  }

  return (
    <>

      <Navbar></Navbar>
      <Banner></Banner>

      <div className="auction-container bg-sky-50">

        <div className="pt-[140px] px-[100px] pb-[100px] flex gap-5">

          <div className="left-container w-[70%]">
            <div>
              <h1 className="font-medium text-3xl text-[#0E2954] mb-3">Active Auctions</h1>
              <p className="text-lg text-[#000000] mb-4">Discover and bid on extraordinary items</p>
            </div>

            {/* Auction data part */}
            <div className="bg-white rounded-2xl py-16 px-8">
              <Auctons handleFavoritesItems={handleFavoritesItems} items={items} colors={colors}></Auctons>
              <Buttons></Buttons>
            </div>

          </div>

          <div className="right-container w-[30%] mt-[90px]">
            <div className="bg-white rounded-2xl">

              {/* favourite top part */}
              <div className="mb-3">
                <p className="flex justify-center items-center gap-2 pt-8 pb-5 font-medium text-3xl text-blue-400"> <span><FaRegHeart size={25} /></span> Favorite Items</p>
                <div className="border-b border-base-300"></div>
              </div>

              {/* favourite middle part  */}
              <div>

                {items.length === 0 ? (
                  <div className="text-center px-3">
                    <h1 className="font-medium text-2xl text-[#000000] pt-4">No favorites yet</h1>
                    <p className="text-lg text-[#000000] py-5">Click the heart icon on any item <br></br> to add it to your favorites</p>
                  </div>
                ) : (
                  items.map(item => <Favorites key={item.id} item={item} handleRemoveBtn={handleRemoveBtn}></Favorites>)
                )}

              </div>

              {/* toast */}
              <ToastContainer />
              
              <div className="border-b border-base-300"></div>

              {/* favourite money add part */}
              <div className="flex justify-around py-5">
                <div>
                  <h1 className="font-medium text-2xl text-[#000000]">Total Bids Amount</h1>
                </div>
                <div>
                  <h1 className="font-medium text-2xl text-[#000000]">${moneys}</h1>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      <Footer></Footer>

    </>
  )
}

export default App
