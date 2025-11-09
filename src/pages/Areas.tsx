import { useState, useEffect } from "react";
import SectionHeading from "../components/SectionHeading";
import BackToTopButton from "../components/BackToTopButton";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "../components/ui/button";
import InteractiveJapanMap from "../components/InteractiveJapanMap"; // Import the new component

interface RegionInfo {
  id: string;
  name: string;
  japName: string;
  description: string;
  highlights: string[];
  image: string;
}

const AreasPage = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  const handleOpenLinkInModal = (url: string, title: string) => {
    setSelectedLink(url);
    setSelectedTitle(title);
  };

  const handleCloseLinkModal = () => {
    setSelectedLink(null);
    setSelectedTitle(null);
  };

  const handleMapSelect = (prefectureName: string) => {
    const selectedRegionObject = regions.find(
      (region) => region.name.toLowerCase() === prefectureName.toLowerCase()
    );
    if (selectedRegionObject) {
      setSelectedRegion(selectedRegionObject.id);
    } else {
      setSelectedRegion(null); // Clear selection if not found
    }
  };

  const regions: RegionInfo[] = [
    {
      id: "hokkaido",
      name: "Hokkaido",
      japName: "北海道",
      description:
        "Japan's northernmost island, known for its stunning natural beauty, skiing, hot springs, and delicious seafood. Hokkaido has a cooler climate than the rest of Japan, making it popular for winter sports.",
      highlights: [
        "Sapporo - Famous for its annual snow festival and beer",
        "Daisetsuzan National Park - Japan's largest national park",
        "Furano - Known for lavender fields in summer",
        "Niseko - Premier ski resort area",
        "Shiretoko Peninsula - UNESCO World Heritage site known for diverse wildlife",
      ],
      image: "Hokkaido.jpg",
    },
    {
      id: "tohoku",
      name: "Tohoku",
      japName: "東北",
      description:
        "The northeastern region of Honshu, consisting of six prefectures. It's known for its rural landscapes, hot springs, historic castles, and samurai districts. Tohoku is famous for its summer festivals and winter snow.",
      highlights: [
        "Hirosaki - Home to one of Japan's most beautiful cherry blossom spots",
        "Sendai - The region's largest city",
        "Aomori - Famous for its Nebuta Festival",
        "Yamadera - Mountain temple with stunning views",
        "Kakunodate - Well-preserved samurai district",
      ],
      image: "Tohoku.jpg",
    },
    {
      id: "kanto",
      name: "Kanto",
      japName: "関東",
      description:
        "The most populous and economically developed region, home to Tokyo, Japan's capital. The Kanto Plain is the largest flat area in Japan, supporting a high population density and agricultural productivity.",
      highlights: [
        "Tokyo - Japan's vibrant capital city",
        "Yokohama - Japan's second-largest city with a scenic harbor area",
        "Kamakura - Historic city with many temples and the Great Buddha",
        "Nikko - UNESCO World Heritage site with elaborate shrines",
        "Mount Fuji - Japan's highest mountain (shared with Chubu region)",
      ],
      image: "Kanto.jpg",
    },
    {
      id: "chubu",
      name: "Chubu",
      japName: "中部",
      description:
        "The central region of Honshu, featuring the Japanese Alps. It's a mountainous area known for its traditional crafts, historic villages, and outdoor activities. The region also includes the major industrial center of Nagoya.",
      highlights: [
        "Nagoya - Japan's fourth-largest city and manufacturing hub",
        "Kanazawa - Known for preserved samurai and geisha districts",
        "Shirakawa-go - UNESCO World Heritage village with traditional gassho-zukuri farmhouses",
        "Japanese Alps - Popular for hiking and skiing",
        "Matsumoto - Home to one of Japan's oldest original castles",
      ],
      image: "Chubu.jpg",
    },
    {
      id: "kinki",
      name: "Kinki/Kansai",
      japName: "近畿/関西",
      description:
        "The cultural and historical heart of Japan, home to the ancient capitals of Kyoto and Nara. Kansai is known for its distinct dialect, cuisine, and cultural identity that differs from the Kanto region.",
      highlights: [
        "Kyoto - Japan's cultural capital with numerous temples and shrines",
        "Osaka - Known for its food culture and outgoing people",
        "Nara - Japan's first permanent capital with historic temples and free-roaming deer",
        "Kobe - Cosmopolitan port city famous for its beef",
        "Mount Koya - Sacred Buddhist mountain with temple lodgings",
      ],
      image: "Kansai.jpg",
    },
    {
      id: "chugoku",
      name: "Chugoku",
      japName: "中国",
      description:
        "The westernmost region of Honshu, divided by mountains into the San'in (north) and San'yo (south) areas. The region is known for its rich history, including Hiroshima, and beautiful landscapes along the Seto Inland Sea.",
      highlights: [
        "Hiroshima - Site of the atomic bombing and now a city of peace",
        "Miyajima Island - Home to the iconic floating torii gate",
        "Himeji - Location of Japan's most spectacular castle",
        "Tottori - Famous for its sand dunes",
        "Izumo - Site of one of Japan's most important shrines",
      ],
      image: "Chugoku.jpg",
    },
    {
      id: "shikoku",
      name: "Shikoku",
      japName: "四国",
      description:
        "The smallest of Japan's four main islands, known for its mountainous landscape, udon noodles, and the 88-temple pilgrimage route. Shikoku has maintained much of its traditional character and rural charm.",
      highlights: [
        "Matsuyama - Largest city on the island and home to Dogo Onsen, one of Japan's oldest hot springs",
        "Takamatsu - Gateway to Shikoku with famous Ritsurin Garden",
        "Iya Valley - Remote valley with vine bridges and traditional farmhouses",
        "Naruto - Known for its whirlpools",
        "The 88 Temple Pilgrimage - Famous Buddhist pilgrimage route",
      ],
      image: "Shikoku.jpeg",
    },
    {
      id: "kyushu",
      name: "Kyushu & Okinawa",
      japName: "九州・沖縄",
      description:
        "Kyushu is the southernmost of Japan's main islands, known for hot springs, volcanoes, and a subtropical climate. Okinawa consists of islands stretching toward Taiwan, with a distinct culture, tropical climate, and beautiful beaches.",
      highlights: [
        "Fukuoka - Kyushu's largest city known for its food and friendly atmosphere",
        "Nagasaki - Historic port city with international influences",
        "Kumamoto - Home to one of Japan's most impressive castles",
        "Beppu and Yufuin - Famous hot spring towns",
        "Okinawa - Tropical beaches, unique culture, and American influence",
      ],
      image: "Okinawa.jpg",
    },
  ];

  const prefectures = [
    { name: "Hokkaido", image: "/Hokkaido.jpg" },
    { name: "Aomori", image: "/placeholder.svg" },
    { name: "Iwate", image: "/placeholder.svg" },
    { name: "Miyagi", image: "/placeholder.svg" },
    { name: "Akita", image: "/placeholder.svg" },
    { name: "Yamagata", image: "/placeholder.svg" },
    { name: "Fukushima", image: "/placeholder.svg" },
    { name: "Ibaraki", image: "/placeholder.svg" },
    { name: "Tochigi", image: "/placeholder.svg" },
    { name: "Gunma", image: "/placeholder.svg" },
    { name: "Saitama", image: "/placeholder.svg" },
    { name: "Chiba", image: "/placeholder.svg" },
    { name: "Tokyo", image: "/placeholder.svg" },
    { name: "Kanagawa", image: "/placeholder.svg" },
    { name: "Niigata", image: "/placeholder.svg" },
    { name: "Toyama", image: "/placeholder.svg" },
    { name: "Ishikawa", image: "/placeholder.svg" },
    { name: "Fukui", image: "/placeholder.svg" },
    { name: "Yamanashi", image: "/placeholder.svg" },
    { name: "Nagano", image: "/placeholder.svg" },
    { name: "Gifu", image: "/placeholder.svg" },
    { name: "Shizuoka", image: "/placeholder.svg" },
    { name: "Aichi", image: "/placeholder.svg" },
    { name: "Mie", image: "/placeholder.svg" },
    { name: "Shiga", image: "/placeholder.svg" },
    { name: "Kyoto", image: "/placeholder.svg" },
    { name: "Osaka", image: "/placeholder.svg" },
    { name: "Hyogo", image: "/placeholder.svg" },
    { name: "Nara", image: "/placeholder.svg" },
    { name: "Wakayama", image: "/placeholder.svg" },
    { name: "Tottori", image: "/placeholder.svg" },
    { name: "Shimane", image: "/placeholder.svg" },
    { name: "Okayama", image: "/placeholder.svg" },
    { name: "Hiroshima", image: "/placeholder.svg" },
    { name: "Yamaguchi", image: "/placeholder.svg" },
    { name: "Tokushima", image: "/placeholder.svg" },
    { name: "Kagawa", image: "/placeholder.svg" },
    { name: "Ehime", image: "/placeholder.svg" },
    { name: "Kochi", image: "/placeholder.svg" },
    { name: "Fukuoka", image: "/placeholder.svg" },
    { name: "Saga", image: "/placeholder.svg" },
    { name: "Nagasaki", image: "/placeholder.svg" },
    { name: "Kumamoto", image: "/placeholder.svg" },
    { name: "Oita", image: "/placeholder.svg" },
    { name: "Miyazaki", image: "/placeholder.svg" },
    { name: "Kagoshima", image: "/placeholder.svg" },
    { name: "Okinawa", image: "/placeholder.svg" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 md:py-32 px-4 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="Tohoku.jpg"
            alt="Japan Regions Map"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center text-white bg-black/40 backdrop-blur-md rounded-lg border border-white/20 shadow-lg p-3">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 animate-fade-in drop-shadow-lg">
            Regions of Japan
          </h1>
          <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto animate-fade-in-up drop-shadow-md">
            Explore the diverse geographical areas that make up the Land of the
            Rising Sun.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="Japan's Regions"
            subtitle="Japan is officially divided into eight distinct regions, each with its own culture, cuisine, and attractions."
          />
          <div className="prose prose-sm sm:prose-lg max-w-none mb-8">
            <p className="text-justify">
              From the snow-covered mountains of Hokkaido in the north to the
              tropical beaches of Okinawa in the south, Japan’s regions offer
              incredible diversity in landscapes, climates, and cultural
              experiences. Each region has developed its own unique identity
              while maintaining connections to the broader Japanese culture.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg sm:ml-[-50px]">
            <InteractiveJapanMap
              onPrefectureClick={handleMapSelect}
              prefectures={prefectures}
            />
          </div>
        </div>
      </section>

      {/* Regions Interactive Map/List */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Region List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 sticky top-20 lg:top-24 self-start">
                <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                  Select a Region
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {regions.map((region) => (
                    <li key={region.id}>
                      <button
                        onClick={() => setSelectedRegion(region.id)}
                        className={`group w-full text-left px-3 py-2 sm:px-4 sm:py-3 rounded-lg transition-all duration-300 ${
                          selectedRegion === region.id
                            ? "bg-gray-800 text-white shadow-lg"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                        }`}
                      >
                        <span className="font-medium text-sm sm:text-base">
                          {region.name}
                        </span>{" "}
                        <span className="text-xs sm:text-sm">
                          {region.japName}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Region Details */}
            <div className="lg:col-span-2">
              {selectedRegion ? (
                <div className="bg-white rounded-xl shadow-md overflow-hidden card-3d">
                  {regions.find((r) => r.id === selectedRegion) && (
                    <>
                      <div className="relative h-48 sm:h-64 md:h-80">
                        <img
                          src={
                            regions.find((r) => r.id === selectedRegion)?.image
                          }
                          alt={
                            regions.find((r) => r.id === selectedRegion)?.name
                          }
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 p-2 text-white bg-black/40 backdrop-blur-md rounded-lg border border-white/20 shadow-lg">
                          <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                            {regions.find((r) => r.id === selectedRegion)?.name}{" "}
                            <span className="text-xs sm:text-sm md:text-base">
                              {
                                regions.find((r) => r.id === selectedRegion)
                                  ?.japName
                              }
                            </span>
                          </h2>
                        </div>
                      </div>
                      <div className="p-4 sm:p-6">
                        <p className="text-gray-700 text-sm sm:text-base mb-4 sm:mb-6">
                          {
                            regions.find((r) => r.id === selectedRegion)
                              ?.description
                          }
                        </p>
                        <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                          Highlights:
                        </h3>
                        <ul className="space-y-2">
                          {regions
                            .find((r) => r.id === selectedRegion)
                            ?.highlights.map((highlight, idx) => (
                              <li
                                key={idx}
                                className="flex items-start text-sm sm:text-base"
                              >
                                <span className="text-indigo-600 mr-2">•</span>
                                <span>{highlight}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] text-center">
                  <img
                    src="https://s3-ap-northeast-1.amazonaws.com/bhive-jp/media/yabai/article/2098/2098_1_map_prefectures.jpg"
                    alt="Japan Map"
                    className="w-full max-w-xs sm:max-w-md mx-auto mb-4 sm:mb-6 rounded-lg"
                  />
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                    Select a Region
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Choose a region from the list to see detailed information
                    about its geography, culture, and highlights.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Prefectures Overview */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Japan's 47 Prefectures"
            subtitle="Each region is divided into prefectures, which are the primary administrative divisions in Japan."
            className="mb-8 sm:mb-10"
          />
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-4 sm:p-6 lg:p-8">
                <p className="text-gray-700 text-sm sm:text-base mb-4 sm:mb-6">
                  Japan is divided into 47 prefectures (都道府県, todōfuken),
                  which are the first-level administrative divisions. They
                  include 43 prefectures proper (県, ken), two urban prefectures
                  (府, fu: Osaka and Kyoto), one "circuit" or "territory" (道,
                  dō: Hokkaido), and one metropolis (都, to: Tokyo).
                </p>
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                  Prefecture Types:
                </h3>
                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <li className="flex items-start text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold mr-2">
                      都 (to):
                    </span>
                    <span>Tokyo Metropolis (Tokyo-to) - the capital</span>
                  </li>
                  <li className="flex items-start text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold mr-2">
                      道 (dō):
                    </span>
                    <span>Hokkaido - the northern island</span>
                  </li>
                  <li className="flex items-start text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold mr-2">
                      府 (fu):
                    </span>
                    <span>
                      Osaka and Kyoto - historically important urban prefectures
                    </span>
                  </li>
                  <li className="flex items-start text-sm sm:text-base">
                    <span className="text-indigo-600 font-bold mr-2">
                      県 (ken):
                    </span>
                    <span>The remaining 43 prefectures</span>
                  </li>
                </ul>
                <p className="text-gray-700 text-sm sm:text-base">
                  Each prefecture is further divided into cities, towns, and
                  villages. Each has its own local government and is overseen by
                  a governor and a unicameral prefecture assembly, both elected
                  by the people.
                </p>
              </div>
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px]">
                <img
                  src="https://www.researchgate.net/publication/351106013/figure/fig2/AS:1017070426812417@1619499894313/Map-of-Japanese-prefectures-The-Japanese-prefectures-were-divided-into-nine-regions-in_Q320.jpg"
                  alt="Japan Prefectures Map"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learn More */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-indigo text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Ready to Explore Japan?
          </h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
            Discover more about each region’s unique attractions, cuisine, and
            cultural experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <button
              onClick={() =>
                handleOpenLinkInModal(
                  "https://en.wikipedia.org/wiki/List_of_regions_of_Japan",
                  "Regions of Japan Guide"
                )
              }
              className="glass-button text-sm sm:text-base px-4 py-2 sm:px-5 sm:py-3"
            >
              Regions of Japan Guide
            </button>
            <button
              onClick={() =>
                handleOpenLinkInModal(
                  "https://zinglanguages.b-cdn.net/wp-content/uploads/2021/12/Map-of-Prefectures-of-Japan-1.webp",
                  "Explore All Areas"
                )
              }
              className="glass-button text-sm sm:text-base px-4 py-2 sm:px-5 sm:py-3"
            >
              Explore All Areas
            </button>
          </div>
        </div>
      </section>
      <BackToTopButton size="small" />

      <AnimatePresence>
        {selectedLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] sm:p-4"
            onClick={handleCloseLinkModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-xl shadow-2xl w-full h-full max-w-full max-h-[95vh] flex flex-col relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-2 border-b bg-gray-50">
                <h3 className="font-bold text-lg text-gray-800">
                  Content Viewer {selectedTitle ? `- ${selectedTitle}` : ""}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCloseLinkModal}
                  className="rounded-full hover:bg-gray-200"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="flex-1 w-full h-full max-w-full bg-gray-100">
                <iframe
                  src={selectedLink}
                  className="w-full h-full border-0"
                  title="Content Viewer"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-top-navigation"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AreasPage;
