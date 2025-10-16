import React from 'react'
import Sidebar from '../components/Sidebar'
import HeaderLogo from '../assets/headlogo.png'
import pkl from '../assets/pkl.png'
import bigboss from '../assets/bigboss.png'
import Add from '../components/Add'
import Footer from './Footer'
import bbv from '../assets/bbv.avif'

const Landing = () => {
  return (
    <>
      <Sidebar />
      <div className="p-4 sm:ml-24 bg-black ">
        <div className='flex'>
          <div>
            <img src={HeaderLogo} width={"580px"} height={"550px"} alt="headerlogo" className='' />
          </div>
          <div className="p-4 rounded-xl shadow-md text-white flex flex-col items-start justify-center space-x-4">
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={pkl}
                alt="PKL Logo"
                className="w-12 h-12 rounded-md object-contain" />
              <div>
                <h2 className="text-lg font-semibold">Pro Kabaddi League</h2>
                <p className="text-sm text-gray-400 mb-2">Pro Kabaddi League</p>
              </div>
            </div>
            <div className=''>
              <p className="max-w-[420px] font-semibold text-gray-300 mb-4">
                Visit Pro Kabaddi Website to follow latest news, schedule and live scores
              </p>

              <button className="mt-3 px-14 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold text- rounded-md transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-screen overflow-hidden">


        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={bbv}  
          autoPlay
          loop
          muted
        />

        <div className="absolute top-0 left-0 w-full h-full bg-black/15">
        </div>

        <div className="relative p-4 sm:ml-24 h-full flex items-end">
          <div className="text-gray-200 space-y-4 p-6 rounded-lg max-w-3xl">
            <img src={bigboss} alt="bigboss logo" className="w-96" />

            <div>
              <p>2025 · U/A 16+ · Malayalam</p>
              <p className="max-w-md">
                Mohanlal returns with a new season of the greatest reality show! In this game of brains, betrayal and alliances, who will avoid trouble and emerge...
              </p>
              <p>Reality | Drama | Rivalry | Controversial</p>

              <div>
                <button className="mt-3 px-32 py-3 bg-gradient-to-r from-blue-500 to-pink-500  text-white font-bold rounded-md transition">
                  Watch Now
                </button>
                <button className="mt-3 ml-2 px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-md transition">
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:ml-24 bg-black  ">
        <div>
          <Add />
          <Footer />
        </div>
      </div>


    </>
  )
}

export default Landing