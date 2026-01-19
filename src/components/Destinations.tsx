import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Define the regions and destinations with provided URLs
const regions = [
  {
    name: 'Hokkaido Region',
    destinations: [
      { name: 'Sapporo', url: 'https://www.japan-guide.com/e/e2163.html' },
      { name: 'Hakodate', url: 'https://www.japan-guide.com/e/e5350.html' },
    ],
  },
  {
    name: 'Tohoku Region',
    destinations: [
      { name: 'Aomori', url: 'https://www.japan-guide.com/e/e3750.html' },
      { name: 'Akita', url: 'https://www.japan-guide.com/e/e3600.html' },
      { name: 'Iwate (Morioka)', url: 'https://www.japan-guide.com/e/e5050.html' },
      { name: 'Yamagata', url: 'https://www.japan-guide.com/e/e9175.html' },
      { name: 'Miyagi (Sendai)', url: 'https://www.japan-guide.com/e/e5150.html' },
      { name: 'Fukushima', url: 'https://www.japan-guide.com/e/e6450.html' },
    ],
  },
  {
    name: 'Kanto Region',
    destinations: [
      { name: 'Tokyo', url: 'https://www.japan-guide.com/e/e2164.html' },
      { name: 'Kanagawa (Yokohama)', url: 'https://www.japan-guide.com/e/e2156.html' },
      { name: 'Chiba', url: 'https://www.japan-guide.com/e/e6400.html' },
      { name: 'Saitama', url: 'https://www.japan-guide.com/e/e6500.html' },
      { name: 'Ibaraki', url: 'https://www.japan-guide.com/e/e6200.html' },
      { name: 'Tochigi (Nikko)', url: 'https://www.japan-guide.com/e/e3800.html' },
      { name: 'Gunma', url: 'https://www.japan-guide.com/e/e6300.html' },
    ],
  },
  {
    name: 'Kansai Region',
    destinations: [
      { name: 'Osaka', url: 'https://www.japan-guide.com/e/e2157.html' },
      { name: 'Kyoto', url: 'https://www.japan-guide.com/e/e2158.html' },
    ],
  },
  {
    name: 'Chugoku Region',
    destinations: [
      { name: 'Hiroshima', url: 'https://www.japan-guide.com/e/e2160.html' },
      { name: 'Shimane (Matsue)', url: 'https://www.japan-guide.com/e/e5800.html' },
    ],
  },
  {
    name: 'Shikoku Region',
    destinations: [
      { name: 'Kumano Kodo', url: 'https://www.japan-guide.com/e/e4950.html' },
    ],
  },
  {
    name: 'Kyushu Region',
    destinations: [
      { name: 'Beppu', url: 'https://www.japan-guide.com/e/e4700.html' },
      { name: 'Amami Oshima', url: 'https://www.japan-guide.com/e/e4690.html' },
    ],
  },
  {
    name: 'Islands',
    destinations: [
      { name: 'Sado Island', url: 'https://www.japan-guide.com/e/e7725.html' },
    ],
  },
  {
    name: 'Hot Spring Retreats',
    destinations: [
      { name: 'Hakone', url: 'https://www.japan-guide.com/e/e5200.html' },
    ],
  },
];

const Destinations = () => {
  const [openRegion, setOpenRegion] = useState<string | null>(null);

  // Toggle the open state of a region
  const toggleRegion = (regionName: string) => {
    setOpenRegion(openRegion === regionName ? null : regionName);
  };

  const gradient = 'from-cyan-500 to-blue-500';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 p-2 sm:p-4 [perspective:1000px]">
      {regions.map((region, index) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group w-full"
            >
              <div
                key={region.name}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-blue-200/50 border-gray-200/80 [transform-style:preserve-3d] group-hover:[transform:translateZ(30px)_rotateX(-8deg)]"
              >
                <button
                  className={`w-full p-4 sm:p-5 text-left font-bold text-base sm:text-lg bg-gradient-to-r ${gradient} text-white shadow-md hover:shadow-lg transition-all duration-300 flex justify-between items-center hover:brightness-110`}
                  onClick={() => toggleRegion(region.name)}
                >
                  {region.name}
                  <motion.span
                    animate={{ rotate: openRegion === region.name ? 135 : 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="ml-2 text-xl sm:text-2xl font-light"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openRegion === region.name && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <ul className="p-3 sm:p-4 space-y-1 sm:space-y-2 bg-slate-50 border-t border-gray-200/80">
                        {region.destinations.map((dest) => (
                          <li key={dest.name}>
                            <a
                              // href={dest.url}
                              // target="_blank"
                              // rel="noopener noreferrer"
                              className="text-gray-600 hover:text-indigo-600 font-medium hover:underline text-sm sm:text-base transition-colors"
                            >
                              - {dest.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
        )
      )}
    </div>
  );
};

export default Destinations;