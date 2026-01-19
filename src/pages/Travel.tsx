import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import CardComponent from "../components/CardComponent";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "../components/ui/button";
import Destinations from "../components/Destinations"; // Added import
import BackToTopButton from "../components/BackToTopButton";

const largeTransportCards = [
  {
    image:
      "https://d20aeo683mqd6t.cloudfront.net/articles/title_images/000/039/989/medium/shutterstock_129691451_%282%29_%281%29.jpg?2020",
    alt: "Japan Rail Pass",
    title: "Japan Rail Pass",
    description:
      "The Japan Rail Pass offers unlimited travel on JR trains nationwide, including most shinkansen (bullet trains). It's one of the best deals for international visitors planning to explore multiple regions.",
    link: "https://en.wikipedia.org/wiki/Japan_Rail_Pass",
  },
  {
    image:
      "https://www.japanlivingguide.com/media/xrofouit/ic-card-in-japan.jpeg",
    alt: "IC Cards",
    title: "IC Cards (Suica, PASMO, ICOCA)",
    description:
      "Prepaid IC cards make traveling on public transportation in Japan convenient. Simply tap the card when entering and exiting stations. These cards can also be used for purchases at convenience stores and vending machines.",
    link: "https://en.wikipedia.org/wiki/IC_card",
  },
];

const smallTransportCards = [
  {
    title: "Shinkansen (Bullet Train)",
    description:
      "Japan's high-speed rail network connects major cities with trains reaching speeds up to 320 km/h (200 mph). The shinkansen is known for its punctuality, comfort, and efficiency.",
    link: "https://en.wikipedia.org/wiki/Shinkansen",
    linkTitle: "Shinkansen Guide",
  },
  {
    title: "Local Trains & Subway",
    description:
      "Japan's extensive network of local trains and subway systems makes getting around cities and regions convenient. Major cities have comprehensive subway networks with English signage.",
    link: "https://en.wikipedia.org/wiki/Public_transport_in_Japan",
    linkTitle: "Local Transportation Guide",
  },
  {
    title: "Buses & Ferries",
    description:
      "Highway buses offer budget-friendly travel between cities, while local buses serve areas not covered by trains. Ferries connect Japan's many islands and can be a scenic travel option.",
    link: "https://en.wikipedia.org/wiki/Bus_transport_in_Japan",
    linkTitle: "Bus Travel Guide",
  },
];

const TravelPage = () => {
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Japan Travel - Shibuya Crossing"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-2xl md:text-4xl font-bold mb-4 animate-fade-in">
            Discover Japan
          </h1>
          <p className="text-sm md:text-lg max-w-2xl mx-auto animate-fade-in-up">
            Explore Japan's vibrant cities, serene countryside, and everything
            in between with our comprehensive travel guides.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="Japan is Calling You"
            subtitle="Plan your perfect journey through the Land of the Rising Sun"
          />

          <div className="prose prose-lg max-w-none text-justify">
            <p>
              Spread across 7000 islands and dotted with megacities, mountain
              ranges, and mighty national parks, Japan can appear a little
              intimidating to explore at first glance.
            </p>
            <p>
              But look a little closer, and you'll find this Asian powerhouse is
              a delight to travel around, whether by train, ferry or using a
              hired set of wheels. The ten biggest cities in Japan are Tokyo,
              Yokohama, Osaka, Nagoya, Sapporo, Fukuoka, Kawasaki, Kobe, Kyoto
              and Saitama. Here we profile each of them.
            </p>
          </div>
        </div>
      </section>

      {/* Major Cities */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Major Cities"
            subtitle="Explore Japan's vibrant urban centers"
            className="mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6 md:gap-8">
            {[
              {
                image: "https://static.toiimg.com/photo/47145223.cms",
                title: "TOKYO (東京)",
                description:
                  "Tokyo (東京) is Japan's capital and the world's most populous metropolis. It is also one of Japan's 47 prefectures, consisting of 23 central city wards, multiple cities, towns and villages west of the city center.",
                externalLink: "https://en.wikipedia.org/wiki/Tokyo",
              },
              {
                image: "Osaka_City.jpg",
                title: "OSAKA (大阪)",
                description:
                  "Osaka (大阪) is Japan's second largest metropolitan area after Tokyo. It has been the economic powerhouse of the Kansai Region for many centuries. Osaka was formerly known as Naniwa.",
                externalLink: "https://en.wikipedia.org/wiki/Osaka",
              },
              {
                image: "Yokohama.jpg",
                title: "YOKOHAMA (横浜)",
                description:
                  "Yokohama (横浜市) is the capital of Kanagawa Prefecture, Japan's largest city after Tokyo, located in the Kantō region of the main island of Honshū. It's known for its futuristic Minato Mirai waterfront district and harbor area.",
                externalLink: "https://en.wikipedia.org/wiki/Yokohama",
              },
              {
                image: "https://wallpaperaccess.com/full/1611493.jpg",
                title: "NAGOYA (名古屋)",
                description:
                  "Nagoya (名古屋) is Japan's fourth most populated city after Tokyo, Yokohama and Osaka. It is the capital of Aichi Prefecture and the principal city of the Nobi plain, one of Honshu's three large plains and metropolitan centers.",
                externalLink: "https://en.wikipedia.org/wiki/Nagoya",
              },
              {
                image: "https://wallpaperaccess.com/full/1946131.jpg",
                title: "SAPPORO (札幌)",
                description:
                  "Sapporo (札幌) is the capital of Hokkaido and Japan's fifth largest city. Sapporo is also one of the nation's youngest major cities. Sapporo became world famous in 1972 when the Olympic Winter Games were held there.",
                externalLink: "https://en.wikipedia.org/wiki/Sapporo",
              },
              {
                image: "https://wallpaperaccess.com/full/1634914.jpg",
                title: "FUKUOKA (福岡)",
                description:
                  "Fukuoka (福岡) is Kyushu's largest and one of Japan's ten most populated cities. Fukuoka has been an important harbor city for centuries and was chosen by the Mongol invasion forces as their landing point in the 13th century.",
                externalLink: "https://en.wikipedia.org/wiki/Fukuoka",
              },
            ].map((city, index) => (
              <motion.div
                key={city.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                whileHover={{
                  scale: 1.05,
                }}
                className="h-full"
              >
                <CardComponent
                  {...city}
                  onCardClick={(url, title) =>
                    handleOpenLinkInModal(url, title)
                  }
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Explore Destinations"
            subtitle="Discover Japan’s prefectures, each with its own culture and charm"
            className="mb-10"
            subtitleClassName="!text-gray-800"
          />
          <Destinations />
        </div>
      </section>

      {/* Transportation Guide */}
      <section className="py-20 px-4 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Transportation Guide"
            subtitle="Getting around Japan efficiently and comfortably"
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 [perspective:1000px]">
            {largeTransportCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50, rotateX: -10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group w-full h-full"
              >
                <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] overflow-hidden h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                      {card.description}
                    </p>
                    <button
                      onClick={() =>
                        handleOpenLinkInModal(card.link, card.title)
                      }
                      className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition-colors self-start group/button"
                    >
                      Learn more
                      <span className="transform transition-transform duration-300 group-hover/button:translate-x-1 ml-1.5">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 [perspective:1000px]">
            {smallTransportCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                className="group w-full h-full"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:translateZ(20px)_scale(1.05)] border border-slate-200/80 h-full flex flex-col hover:border-indigo-400">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 mb-6 flex-grow">
                    {card.description}
                  </p>
                  <button
                    onClick={() =>
                      handleOpenLinkInModal(card.link, card.linkTitle)
                    }
                    className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition-colors self-start group/button"
                  >
                    {card.linkTitle}
                    <span className="transform transition-transform duration-300 group-hover/button:translate-x-1 ml-1.5">
                      →
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title="Essential Travel Tips"
            subtitle="Make the most of your Japanese adventure"
            className="mb-10"
          />

          <div className="space-y-8 [perspective:1000px]">
            {[
              {
                title: "Best Time to Visit",
                content: (
                  <p className="text-gray-700">
                    Spring (March to May) for cherry blossoms and fall
                    (September to November) for autumn foliage are the most
                    popular seasons. Summer (June to August) can be hot and
                    humid with festivals, while winter (December to February)
                    offers skiing and hot springs with fewer tourists.
                  </p>
                ),
              },
              {
                title: "Etiquette & Customs",
                content: (
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      • Remove shoes when entering homes, traditional ryokan
                      inns, and some restaurants
                    </li>
                    <li>
                      • Bow when greeting people (the deeper the bow, the more
                      respect shown)
                    </li>
                    <li>
                      • Tipping is not customary and can sometimes cause
                      confusion
                    </li>
                    <li>
                      • Be mindful of noise levels on public transportation
                    </li>
                    <li>
                      • Always carry trash with you as public trash bins are
                      limited
                    </li>
                  </ul>
                ),
              },
              {
                title: "Connectivity & Navigation",
                content: (
                  <>
                    <p className="text-gray-700 mb-4">
                      Rent a pocket WiFi device or get a travel SIM card for
                      internet access. Download offline maps and translation
                      apps to help navigate. Japan's Google Maps is extremely
                      accurate for public transportation.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() =>
                          handleOpenLinkInModal(
                            "https://en.wikipedia.org/wiki/Internet_in_Japan",
                            "Internet Access Guide",
                          )
                        }
                        className="inline-flex items-center text-indigo-600 hover:underline"
                      >
                        Internet Access Guide
                      </button>
                      <span className="text-gray-400">|</span>
                      <button
                        onClick={() =>
                          handleOpenLinkInModal(
                            "https://en.wikipedia.org/wiki/Communication_in_Japan",
                            "Communication Tips",
                          )
                        }
                        className="inline-flex items-center text-indigo-600 hover:underline"
                      >
                        Communication Tips
                      </button>
                    </div>
                  </>
                ),
              },
              {
                title: "Money & Payment",
                content: (
                  <>
                    <p className="text-gray-700 mb-4">
                      Japan is still largely a cash-based society, especially
                      outside major cities. Carry sufficient cash for daily
                      expenses. Credit cards are increasingly accepted in
                      tourist areas, hotels, and larger establishments.
                    </p>
                    <button
                      onClick={() =>
                        handleOpenLinkInModal(
                          "https://en.wikipedia.org/wiki/Japanese_yen",
                          "Currency & Money Guide",
                        )
                      }
                      className="inline-flex items-center text-indigo-600 hover:underline"
                    >
                      Currency & Money Guide
                    </button>
                  </>
                ),
              },
            ].map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="group"
              >
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl p-6 transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:translateZ(20px)_scale(1.02)] border border-slate-200/50 hover:border-indigo-300/80">
                  <h3 className="text-xl font-semibold mb-3">{tip.title}</h3>
                  {tip.content}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 p-4 sm:p-8 bg-gradient-indigo rounded-xl shadow-lg text-white text-center">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">
              Need More Travel Advice?
            </h3>
            <p className="mb-6 text-sm sm:text-base">
              Join our community to connect with experienced travelers and
              locals who can help plan your perfect Japan trip.
            </p>
            <a
              href="https://chat.whatsapp.com/JZu3yXhmwqMCoFxc9XZvKM"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button"
            >
              <span className="hidden sm:inline">
                Join Our Japan Travel Community
              </span>
              <span className="sm:hidden">Join Community</span>
            </a>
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
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] p-4"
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
              <div className="flex justify-between items-center px-4 py-2 border-b bg-gray-50">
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
              <div className="flex-1 w-full h-full bg-gray-100">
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

export default TravelPage;
