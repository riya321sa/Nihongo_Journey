import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { foods } from "../Data/foodsData";
import { Helmet } from "react-helmet";
import BackToTopButton from "../components/BackToTopButton";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const FoodDetails = () => {
  const { id } = useParams();
  const food = foods.find((f) => f.id === parseInt(id));

  if (!food) {
    return <div className="text-white text-center py-16">Food not found</div>;
  }

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    appendDots: (dots) => (
      <div className="pb-4">
        <ul className="flex justify-center gap-1">{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="w-2 h-2 rounded-full transition-all duration-300"></div>
    ),
    fade: true,
    cssEase: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  };

  return (
    <>
      <Helmet>
        <title>{food.name} | Nihongo Journey - Japanese Cuisine</title>
        <meta
          name="description"
          content={`Learn about ${food.name}, ${food.shortDescription}.`}
        />
        <meta property="og:title" content={`${food.name} | Nihongo Journey`} />
        <meta property="og:description" content={food.shortDescription} />
        <meta property="og:image" content={food.images?.[0] || ""} />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          rel="canonical"
          href={`https://nihongojourney.com/cuisine/${food.id}`}
        />
      </Helmet>
      <div>
        <motion.div
          className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-orange-900 py-8 px-4 md:px-6 overflow-x-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-4 text-center">
              <Link
                to="/cuisine"
                className="bg-gradient-to-r from-red-500 to-orange-600 text-white px-4 py-2 rounded-full shadow-lg hover:from-red-600 hover:to-orange-700 transition-all duration-300 inline-flex items-center gap-2 text-sm md:text-base"
              >
                Back to Cuisine
              </Link>
            </div>
            <div className="flex flex-col md:flex-row gap-6 p-6 md:p-10">
              <div className="md:w-1/2">
                <motion.h1
                  className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 text-center bg-gradient-to-r from-red-500 to-orange-600 bg-clip-text text-transparent pb-2"
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  {food.name}
                </motion.h1>
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {food.fullDescription.split("\n").map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-gray-700 text-base md:text-lg mb-4 text-justify"
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              </div>
              <div className="md:w-1/2">
                <div className="md:px-4">
                  <Slider {...sliderSettings}>
                    {food.images?.map((img, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                      >
                        <img
                          src={img}
                          alt={`${food.name} - Image ${index + 1}`}
                          className="w-full mx-auto h-[220px] md:h-[260px] rounded-2xl object-cover border-2 border-gray-200"
                        />
                      </motion.div>
                    ))}
                  </Slider>
                </div>
              </div>
            </div>
            <motion.div
              className="p-6 md:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center">
                Featured Video
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 max-w-3xl mx-auto">
                {food.videoUrls?.map((url, index) => (
                  <div
                    key={index}
                    className="relative"
                    style={{ paddingBottom: "56.25%" }}
                  >
                    <iframe
                      className="absolute top-0 left-0 w-full h-full rounded-xl shadow-lg"
                      src={url}
                      title={`${food.name}'s Featured Video ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <BackToTopButton size="small" />
        </motion.div>
      </div>
    </>
  );
};

export default FoodDetails;
