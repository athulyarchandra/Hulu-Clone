import img1 from '../assets/img1.avif'
import img2 from '../assets/img2.avif'
import img3 from '../assets/img3.avif'
import img4 from '../assets/img4.avif'
import LR3 from '../assets/LR3.avif'
import LR5 from '../assets/LR5.avif'
import LR6 from '../assets/LR6.avif'
import LR1 from '../assets/LR1.avif'
import LR2 from '../assets/LR2.avif'
import LR4 from '../assets/LR4.avif'
import LR9 from '../assets/LR9.avif'
import AE2 from '../assets/AE2.avif'
import AE3 from '../assets/AE3.avif'
import AE4 from '../assets/AE4.avif'
import AE5 from '../assets/AE5.avif'
import nss1 from '../assets/nss1.avif'
import nss2 from '../assets/nss2.avif'
import nss3 from '../assets/nss3.avif'
import nss4 from '../assets/nss4.avif'
import nss5 from '../assets/nss5.avif'
import cm1 from '../assets/cm1.avif'
import cm2 from '../assets/cm2.avif'
import cm3 from '../assets/cm3.avif'
import cm4 from '../assets/cm4.avif'
import cm5 from '../assets/cm5.avif'
import db from '../assets/db.webp'
import db2 from '../assets/db2.webp'
import db3 from '../assets/db3.webp'
import db4 from '../assets/db4.webp'
import db5 from '../assets/db5.webp'
import db6 from '../assets/db6.webp'
import db7 from '../assets/db7.webp'


const Card = () => {

  return (
    <>
      <div className="flex gap-6 relative">
        {[img1, img2, img3, img4, img1].map((img, i) => (
          <div
            key={i}
            className="relative group w-[280px] cursor-pointer"
          >
            <img
              src={img}
              alt={`video-${i}`}
              className="w-full rounded-[2px] transition-transform duration-300 group-hover:scale-105"
            />
            <h1 className="text-white text-xl font-semibold pe-2 mt-2">
              BBMal Day 71: Held by a Rope, Torn by Opinions
            </h1>

            <div
              className="
          absolute top-0 left-0
          opacity-0 scale-95 translate-y-3
          group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-6
          transition-all duration-300 ease-out z-50
        "
            >
              <div className="w-[360px] bg-[#141414] rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={img}
                  alt="preview"
                  className="w-full h-[200px] object-cover"
                />

                <div className="p-3">
                  <h4 className="font-semibold text-lg text-white">BBMal Day 71</h4>
                  <p className="text-sm text-gray-400 mb-2">
                    Held by a Rope, Torn by Opinions
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    2025 • Reality • 1 Season
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6">
        <h3 className="text-white font-bold text-[20px] mb-4">Latest Releases</h3>

        <div className="flex gap-6 relative">
          {[LR1, LR2, LR3, LR4, LR5, LR9, LR6].map((img, i) => (
            <div key={i} className="relative group w-[180px] h-[250px] cursor-pointer">
              <img
                src={img}
                alt={`poster-${i}`}
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105" />

              <div className=" absolute top-0 left-0 opacity-0 scale-95 translate-y-2 group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-8 transition-all duration-300 ease-out z-50">
                <div className="w-[320px] h-[380px] bg-[#141414] text-white rounded-lg overflow-hidden shadow-2xl">
                  <img src={img} alt="preview" className="w-full h-[200px] object-cover" />

                  <div className="p-3 flex flex-col gap-2">
                    <h4 className="font-semibold text-lg">Police Police</h4>
                    <button className="bg-gray-200 text-black font-medium px-3 py-1 rounded-md hover:bg-white transition">
                      ▶ Watch Now
                    </button>

                    <p className="text-xs text-gray-400">
                      2025 • U/A 16+ • 1 Season • 4 Languages
                    </p>
                    <p className="text-sm text-gray-300 leading-snug">
                      A cop hires a criminal to become a cop illegally. How long will they manage to get away with it?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      <div className="p-6">
        <h3 className="text-white font-bold text-[20px] mb-4">Latest Releases</h3>

        <div className="flex gap-6 relative">
          {[db, db2, db3, db4, db5, db6, db7].map((img, i) => (
            <div key={i} className="relative group w-[180px] h-[250px] cursor-pointer">
              <img
                src={img}
                alt={`poster-${i}`}
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105" />

              <div className=" absolute top-0 left-0 opacity-0 scale-95 translate-y-2 group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-8 transition-all duration-300 ease-out z-50">
                <div className="w-[320px] h-[380px] bg-[#141414] text-white rounded-lg overflow-hidden shadow-2xl">
                  <img src={img} alt="preview" className="w-full h-[200px] object-cover" />

                  <div className="p-3 flex flex-col gap-2">
                    <h4 className="font-semibold text-lg">Police Police</h4>
                    <button className="bg-gray-200 text-black font-medium px-3 py-1 rounded-md hover:bg-white transition">
                      ▶ Watch Now
                    </button>

                    <p className="text-xs text-gray-400">
                      2025 • U/A 16+ • 1 Season • 4 Languages
                    </p>
                    <p className="text-sm text-gray-300 leading-snug">
                      A cop hires a criminal to become a cop illegally. How long will they manage to get away with it?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>



      <div className="flex gap-6 relative">
        {[nss1, nss2, nss3, nss4, nss5].map((img, i) => (
          <div
            key={i}
            className="relative group w-[280px] cursor-pointer"
          >
            <img
              src={img}
              alt={`video-${i}`}
              className="w-full rounded-[2px] transition-transform duration-300 group-hover:scale-105"
            />
            <h1 className="text-white text-xl font-semibold pe-2 mt-2">
              BBMal Day 71: Held by a Rope, Torn by Opinions
            </h1>

            <div
              className="
          absolute top-0 left-0
          opacity-0 scale-95 translate-y-3
          group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-6
          transition-all duration-300 ease-out z-50
        "
            >
              <div className="w-[360px] bg-[#141414] rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={img}
                  alt="preview"
                  className="w-full h-[200px] object-cover"
                />

                <div className="p-3">
                  <h4 className="font-semibold text-lg">BBMal Day 71</h4>
                  <p className="text-sm text-gray-400 mb-2">
                    Held by a Rope, Torn by Opinions
                  </p>
                  <button className="bg-gray-200 text-black px-3 py-1 rounded-md font-medium hover:bg-white transition">
                    ▶ Watch Now
                  </button>

                  <p className="text-xs text-gray-400 mt-2">
                    2025 • Reality • 1 Season
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>


      <div className="p-6">
        <h3 className="text-white font-bold text-[20px] mb-4">Latest Releases</h3>

        <div className="flex gap-6 relative">
          {[cm1, cm2, cm3, cm4, cm5].map((img, i) => (
            <div key={i} className="relative group w-[180px] h-[250px] cursor-pointer">
              <img
                src={img}
                alt={`poster-${i}`}
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105" />

              <div className=" absolute top-0 left-0 opacity-0 scale-95 translate-y-2 group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-8 transition-all duration-300 ease-out z-50">
                <div className="w-[320px] h-[380px] bg-[#141414] text-white rounded-lg overflow-hidden shadow-2xl">
                  <img src={img} alt="preview" className="w-full h-[200px] object-cover" />

                  <div className="p-3 flex flex-col gap-2">
                    <h4 className="font-semibold text-lg">Police Police</h4>
                    <button className="bg-gray-200 text-black font-medium px-3 py-1 rounded-md hover:bg-white transition">
                      ▶ Watch Now
                    </button>

                    <p className="text-xs text-gray-400">
                      2025 • U/A 16+ • 1 Season • 4 Languages
                    </p>
                    <p className="text-sm text-gray-300 leading-snug">
                      A cop hires a criminal to become a cop illegally. How long will they manage to get away with it?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 py-3">
        <h3 className="text-white font-bold text-[20px] mb-2">Popular in Reality</h3>

        <div className="flex gap-6 relative">
          {[AE2, AE3, AE4, AE5, AE2, AE3].map((img, i) => (
            <div key={i} className="relative group w-[180px] h-[250px] cursor-pointer">
              <img
                src={img}
                alt={`poster-${i}`}
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105" />

              <div className=" absolute top-0 left-0 opacity-0 scale-95 translate-y-2 group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-8 transition-all duration-300 ease-out z-50">
                <div className="w-[320px] h-[380px] bg-[#141414] text-white rounded-lg overflow-hidden shadow-2xl">
                  <img src={img} alt="preview" className="w-full h-[200px] object-cover" />

                  <div className="p-3 flex flex-col gap-2">
                    <h4 className="font-semibold text-lg">Police Police</h4>
                    <button className="bg-gray-200 text-black font-medium px-3 py-1 rounded-md hover:bg-white transition">
                      ▶ Watch Now
                    </button>

                    <p className="text-xs text-gray-400">
                      2025 • U/A 16+ • 1 Season • 4 Languages
                    </p>
                    <p className="text-sm text-gray-300 leading-snug">
                      A cop hires a criminal to become a cop illegally. How long will they manage to get away with it?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-white font-bold text-[20px] mb-4">Latest Releases</h3>

        <div className="flex gap-6 relative">
          {[db, db2, db3, db4, db5, db6, db7].map((img, i) => (
            <div key={i} className="relative group w-[180px] h-[250px] cursor-pointer">
              <img
                src={img}
                alt={`poster-${i}`}
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105" />

              <div className=" absolute top-0 left-0 opacity-0 scale-95 translate-y-2 group-hover:opacity-100 group-hover:scale-105 group-hover:-translate-y-8 transition-all duration-300 ease-out z-50">
                <div className="w-[320px] h-[380px] bg-[#141414] text-white rounded-lg overflow-hidden shadow-2xl">
                  <img src={img} alt="preview" className="w-full h-[200px] object-cover" />

                  <div className="p-3 flex flex-col gap-2">
                    <h4 className="font-semibold text-lg">Police Police</h4>
                    <button className="bg-gray-200 text-black font-medium px-3 py-1 rounded-md hover:bg-white transition">
                      ▶ Watch Now
                    </button>

                    <p className="text-xs text-gray-400">
                      2025 • U/A 16+ • 1 Season • 4 Languages
                    </p>
                    <p className="text-sm text-gray-300 leading-snug">
                      A cop hires a criminal to become a cop illegally. How long will they manage to get away with it?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>




    </>
  )
}

export default Card