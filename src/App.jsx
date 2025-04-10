
import { useEffect, useState } from 'react'
import './App.css'
import Banner from './components/banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Auctions from './components/Auction/Auctions'
import Footer from './components/Footer/Footer'


function App() {
  
  const [Auction,setAuction]=useState([])
  useEffect(()=>{
fetch('auction.json')
.then(res=>res.json())
.then(data=>setAuction(data.items))

  },[])
  

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <div className=' bg-blue-100 p-8 rounded-md py-24'>
        <div className='w-11/12 mx-auto'>
          <div className='ml-8'>
            <h1 className='text-[#0E2954] text-2xl'>Active Auction</h1>
            <p className='mb-5'>Discover and bid on extraordinary items</p>
            
          </div>
            
                 <Auctions Auctions={Auction}></Auctions>
          
          
        </div>

        
      </div>
      <Footer></Footer>
     
    </>
  )
}

export default App
