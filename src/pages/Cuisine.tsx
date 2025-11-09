import React from "react";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import {
  LayoutGrid,
  Utensils,
  Leaf,
  Soup,
  IceCream,
  Cookie,
  CupSoda,
  Candy,
} from "lucide-react";
import { foods } from "../Data/foodsData";
import { Button } from "../components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const categories = [
  "All",
  "Noodles",
  "Snacks",
  "Sweets",
  "Tea",
  "Ice Cream",
  "Main Course",
];
const dietaryFilters = ["All", "Veg", "Non-Veg"];

// Vegetarian/Non-Vegetarian Food Mark component
const DietaryMark = ({ type }) => {
  if (type === "Veg") {
    return (
      <span
        title="Vegetarian"
        className="inline-flex items-center justify-center"
        style={{
          width: 22,
          height: 22,
          border: "2px solid #22c55e", // medium green border
          borderRadius: 4,
          background: "#fff",
        }}
      >
        <span
          style={{
            display: "block",
            width: 10,
            height: 10,
            background: "#22c55e", // medium green dot
            borderRadius: "50%",
          }}
        />
      </span>
    );
  }
  // Non-Veg
  return (
    <span
      title="Non-Vegetarian"
      className="inline-flex items-center justify-center"
      style={{
        width: 22,
        height: 22,
        border: "2px solid #ef4444", // medium red border
        borderRadius: 4,
        background: "#fff",
      }}
    >
      <span
        style={{
          display: "block",
          width: 10,
          height: 10,
          background: "#ef4444", // medium red dot
          borderRadius: "50%",
        }}
      />
    </span>
  );
};

// A single food card with corrected animations
const FoodCard = ({ food }) => {
  return (
    <Link to={`/food/${food.id}`} className="block h-full">
      <motion.div
        whileHover={{
          scale: 1.05,
          boxShadow: "0px 15px 30px -10px rgba(0,0,0,0.2)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-400 overflow-hidden transform group relative h-full flex flex-col"
      >
        {/* Dietary Mark in top-right */}
        <div className="absolute top-3 right-3 z-10">
          <DietaryMark type={food.dietary} />
        </div>
        <div className="relative h-52">
          <img
            src={food.images[0]}
            alt={food.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute bottom-1 left-1">
            <span
              className="px-1 py-0 md:px-2 md:py-0.5 rounded md:rounded-lg backdrop-blur-md bg-gray-900/60 text-gray-100 font-semibold text-sm md:text-base drop-shadow-lg"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.10)" }}
            >
              {food.name}
            </span>
          </div>
        </div>
        <div className="p-5 flex-grow">
          <p className="text-gray-600 text-sm">{food.shortDescription}</p>
        </div>
      </motion.div>
    </Link>
  );
};

const categoryIcons = {
  Noodles: <Soup className="w-5 h-5 text-yellow-500" />,
  Snacks: <Cookie className="w-5 h-5 text-orange-400" />,
  Tea: <CupSoda className="w-5 h-5 text-green-500" />,
  "Ice Cream": <IceCream className="w-5 h-5 text-blue-400" />,
  "Main Course": <Utensils className="w-5 h-5 text-red-500" />,
  Sweets: <Candy className="w-5 h-5 text-pink-500" />, // Added Sweets icon
};

const dietaryIcons = {
  Veg: <Leaf className="w-5 h-5 text-green-500" />,
  "Non-Veg": <Utensils className="w-5 h-5 text-red-500" />,
};

const CuisinePage = () => {
  const [filteredFoods, setFilteredFoods] = useState(foods);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeDietary, setActiveDietary] = useState("All");

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], [0, -250]);
  const bgOpacity = useTransform(scrollY, [0, 400], [0.3, 0.05]);

  useEffect(() => {
    let filtered = foods;
    if (activeCategory !== "All") {
      filtered = filtered.filter((food) => food.category === activeCategory);
    }
    if (activeDietary !== "All") {
      filtered = filtered.filter((food) => food.dietary === activeDietary);
    }
    setFilteredFoods(filtered);
  }, [activeCategory, activeDietary]);

  return (
    <div
      className="bg-gray-100 min-h-screen overflow-x-hidden"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        style={{
          y: parallaxY,
          opacity: bgOpacity,
          backgroundImage:
            "url(https://www.transparenttextures.com/patterns/sakura.png)",
        }}
        className="absolute top-0 left-0 w-full h-[1000px] bg-repeat -z-10"
      />

      <div className="container mx-auto px-4 py-9">
        {/* Back to Home Button */}
        <div className="pt-2 pb-2 text-center">
          <Link
            to="/"
            className="bg-gradient-to-r from-red-500 to-orange-600 text-white px-4 py-2 rounded-full shadow-lg hover:from-red-600 hover:to-orange-700 transition-all duration-300 inline-flex items-center gap-2 text-sm md:text-base"
          >
            Back to Home
          </Link>
        </div>

        <br />

        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            Japanese Cuisine
          </h1>
          <p className="text-base md:text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore the delicious, artistic, and diverse world of Japanese food.
          </p>
        </motion.div>

        {/* Desktop filter buttons */}
        <div className="hidden md:flex sticky top-4 z-10 flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12 py-4 px-2 bg-gray-100/70 backdrop-blur-lg rounded-xl shadow-sm">
          <div className="flex items-center flex-wrap justify-center gap-1">
            <span className="font-semibold text-gray-800 px-2 text-xs">
              Category:
            </span>
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="rounded-full transition-all duration-200 hover:scale-105 min-w-[90px] text-xs px-4 py-2"
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="flex items-center flex-wrap justify-center gap-1">
            <span className="font-semibold text-gray-800 px-2 text-xs">
              Dietary:
            </span>
            {dietaryFilters.map((filter) => (
              <Button
                key={filter}
                variant={activeDietary === filter ? "default" : "outline"}
                onClick={() => setActiveDietary(filter)}
                className="rounded-full transition-all duration-200 hover:scale-105 min-w-[90px] text-xs px-4 py-2"
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Mobile dropdown filters */}
        <div className="md:hidden sticky top-4 z-10 mb-12 py-3 px-2 bg-white/60 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200">
          <div className="flex flex-row gap-2">
            <div className="w-1/2">
              <Select
                onValueChange={(value) => setActiveCategory(value)}
                defaultValue={activeCategory}
              >
                <SelectTrigger className="w-full h-10 px-2 rounded-lg bg-white/80 border border-gray-300 shadow-md flex items-center gap-2 transition-all focus:ring-2 focus:ring-pink-300 hover:border-pink-400 text-xs relative">
                  <div className="flex items-center gap-2 w-full">
                    <span className="font-semibold text-gray-700 text-xs">
                      Category
                    </span>{" "}
                    {/* Selected value: show original colorful icon and text */}
                    <SelectValue className="ml-2 text-pink-600 font-bold flex items-center gap-1 text-xs">
                      {activeCategory !== "All" && (
                        <span className="inline-flex items-center text-xs">
                          <span className="mr-1 text-xs">
                            {categoryIcons[activeCategory]}
                          </span>
                          <span className="text-xs">{activeCategory}</span>
                        </span>
                      )}
                      {activeCategory === "All" && (
                        <span className="text-xs">{activeCategory}</span>
                      )}
                    </SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-lg shadow-xl border border-gray-200 bg-white/90 backdrop-blur-lg min-w-[100px]">
                  {categories.map((category) => (
                    <SelectItem
                      key={category}
                      value={category}
                      className="px-2 py-2 rounded-lg hover:bg-pink-50 transition-all min-w-[70px] text-xs"
                    >
                      <div className="flex items-center gap-2 w-full">
                        {category !== "All" && categoryIcons[category]}
                        <span className="font-medium text-gray-700 flex-1 truncate text-xs">
                          {category}
                        </span>
                        <span className="ml-2" />
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-1/2">
              <Select
                onValueChange={(value) => setActiveDietary(value)}
                defaultValue={activeDietary}
              >
                <SelectTrigger className="w-full h-10 px-3 rounded-lg bg-white/80 border border-gray-300 shadow-md flex items-center gap-2 transition-all focus:ring-2 focus:ring-green-300 hover:border-green-400 text-xs relative">
                  <style>
                    {`
                      .md\\:hidden [role="button"] > svg {
                        display: none !important;
                      }
                    `}
                  </style>
                  <div className="flex items-center gap-2 w-full">
                    <span className="font-semibold text-gray-700 text-xs">
                      Dietary
                    </span>
                    {/* Selected value: show original colorful icon and text */}
                    <SelectValue className="ml-2 text-green-600 font-bold flex items-center gap-1 text-xs">
                      {activeDietary !== "All" && (
                        <span className="inline-flex items-center text-xs">
                          <span className="mr-1 text-xs">
                            {dietaryIcons[activeDietary]}
                          </span>
                          <span className="text-xs">{activeDietary}</span>
                        </span>
                      )}
                      {activeDietary === "All" && (
                        <span className="text-xs">{activeDietary}</span>
                      )}
                    </SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-lg shadow-xl border border-gray-200 bg-white/90 backdrop-blur-lg min-w-[120px]">
                  {dietaryFilters.map((filter) => (
                    <SelectItem
                      key={filter}
                      value={filter}
                      className="px-4 py-2 rounded-lg hover:bg-green-50 transition-all min-w-[100px] text-xs"
                    >
                      <div className="flex items-center gap-2 w-full">
                        {filter !== "All" && dietaryIcons[filter]}
                        <span className="font-medium text-gray-700 flex-1 truncate text-xs">
                          {filter}
                        </span>
                        <span className="ml-3" />
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-5 gap-y-6 px-2 sm:px-10"
        >
          <AnimatePresence>
            {filteredFoods.map((food) => (
              <motion.div
                layout
                key={food.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <FoodCard food={food} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default CuisinePage;
