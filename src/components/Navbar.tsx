import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  BookOpen,
  Plane,
  Map,
  MapPin,
  Mail,
  Search,
  GraduationCap,
  BookCopy,
  Globe,
  Building,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Data structure for destinations by region
const regions = [
  {
    name: "Hokkaido",
    destinations: [
      { name: "Sapporo", url: "https://www.japan-guide.com/e/e2163.html" },
    ],
  },
  {
    name: "Tohoku",
    destinations: [
      { name: "Sendai", url: "https://www.japan-guide.com/e/e5150.html" },
    ],
  },
  {
    name: "Kanto",
    destinations: [
      { name: "Tokyo", url: "https://www.japan-guide.com/e/e2164.html" },
      { name: "Yokohama", url: "https://www.japan-guide.com/e/e2156.html" },
      { name: "Saitama", url: "https://en.japantravel.com/saitama" },
    ],
  },
  {
    name: "Kansai",
    destinations: [
      { name: "Osaka", url: "https://www.japan-guide.com/e/e2157.html" },
      { name: "Kyoto", url: "https://www.japan-guide.com/e/e2158.html" },
      { name: "Nara", url: "https://www.japan-guide.com/e/e2165.html" },
    ],
  },
  {
    name: "Chugoku",
    destinations: [
      { name: "Hiroshima", url: "https://www.japan-guide.com/e/e2160.html" },
    ],
  },
  {
    name: "Kyushu",
    destinations: [
      { name: "Nagasaki", url: "https://www.japan-guide.com/e/e2162.html" },
    ],
  },
];

// Searchable data moved outside the component for performance
const searchData = {
  courses: {
    n1: {
      keyword: "n1",
      url: "https://drive.google.com/file/d/1Xhu7BJV7Iur5MFTCR7icvQnQRzaY2NQ_/view?usp=sharing",
      internalPath: "/learn",
    },
    n2: {
      keyword: "n2",
      url: "https://drive.google.com/file/d/1Xq3abGiV4yR0ZMk6pII1UN_46xxQbPAJ/view?usp=drive_link",
      internalPath: "/learn",
    },
    n3: {
      keyword: "n3",
      url: "https://drive.google.com/file/d/1ZpJrnG593XgiUcqtu7VMwWgZAtybzlOQ/view?usp=sharing",
      internalPath: "/learn",
    },
    n4: {
      keyword: "n4",
      url: "https://drive.google.com/file/d/1UJYOGGcGOTv8_N7Slk0D8EEfW94Vf5dw/view?usp=drivesdk",
      internalPath: "/learn",
    },
    n5: {
      keyword: "n5",
      url: "https://drive.google.com/file/d/1VKWTSLRO441fbNuicU8OkVYoU_htGBYZ/view?usp=drivesdk",
      internalPath: "/learn",
    },
    jlptn1: {
      keyword: "jlpt n1",
      url: "https://drive.google.com/file/d/1Xhu7BJV7Iur5MFTCR7icvQnQRzaY2NQ_/view?usp=sharing",
      internalPath: "/learn",
    },
    jlptn2: {
      keyword: "jlpt n2",
      url: "https://drive.google.com/file/d/1Xq3abGiV4yR0ZMk6pII1UN_46xxQbPAJ/view?usp=drive_link",
      internalPath: "/learn",
    },
    jlptn3: {
      keyword: "jlpt n3",
      url: "https://drive.google.com/file/d/1ZpJrnG593XgiUcqtu7VMwWgZAtybzlOQ/view?usp=sharing",
      internalPath: "/learn",
    },
    jlptn4: {
      keyword: "jlpt n4",
      url: "https://drive.google.com/file/d/1UJYOGGcGOTv8_N7Slk0D8EEfW94Vf5dw/view?usp=drivesdk",
      internalPath: "/learn",
    },
    jlptn5: {
      keyword: "jlpt n5",
      url: "https://drive.google.com/file/d/1VKWTSLRO441fbNuicU8OkVYoU_htGBYZ/view?usp=drivesdk",
      internalPath: "/learn",
    },
    beginner: {
      keyword: "beginner",
      url: "https://drive.google.com/file/d/1VNqheM7AI1TYL-Mow3mCHcCXPL_mk-nw/view?usp=sharing",
      internalPath: "/learn",
    },
    absoluteBeginner: {
      keyword: "absolute beginner",
      url: "https://drive.google.com/file/d/1V5VB6F2aSNmrpXw2_9P-9xnoFyLswH-e/view?usp=drivesdk",
      internalPath: "/learn",
    },
    alphabets: {
      keyword: "alphabets",
      url: "https://drive.google.com/file/d/1_FgeXtrY8S-JRY7rhC3uIxyKxQGHYeVK/view?usp=sharing",
      internalPath: "/learn",
    },
    jlpt: { keyword: "jlpt", internalPath: "/learn" },
    courses: { keyword: "courses", internalPath: "/learn" },
    learn: { keyword: "learn", internalPath: "/learn" },
    home: { keyword: "home", internalPath: "/" },
    travel: { keyword: "travel", internalPath: "/travel" },
    places: { keyword: "places", internalPath: "/places" },
    areas: { keyword: "areas", internalPath: "/areas" },
    contact: { keyword: "contact", internalPath: "/contact" },
  },
  destinations: {
    tokyo: {
      keyword: "tokyo",
      url: "https://www.japan-guide.com/e/e2164.html",
      internalPath: "/travel",
    },
    osaka: {
      keyword: "osaka",
      url: "https://www.japan-guide.com/e/e2157.html",
      internalPath: "/travel",
    },
    yokohama: {
      keyword: "yokohama",
      url: "https://www.japan-guide.com/e/e2156.html",
      internalPath: "/travel",
    },
    kyoto: {
      keyword: "kyoto",
      url: "https://www.japan-guide.com/e/e2158.html",
      internalPath: "/travel",
    },
    saitama: {
      keyword: "saitama",
      url: "https://en.japantravel.com/saitama",
      internalPath: "/travel",
    },
    hiroshima: {
      keyword: "hiroshima",
      url: "https://www.japan-guide.com/e/e2160.html",
      internalPath: "/travel",
    },
    sendai: {
      keyword: "sendai",
      url: "https://www.japan-guide.com/e/e5150.html",
      internalPath: "/travel",
    },
    sapporo: {
      keyword: "sapporo",
      url: "https://www.japan-guide.com/e/e2163.html",
      internalPath: "/travel",
    },
    nagasaki: {
      keyword: "nagasaki",
      url: "https://www.japan-guide.com/e/e2162.html",
      internalPath: "/travel",
    },
    nara: {
      keyword: "nara",
      url: "https://www.japan-guide.com/e/e2165.html",
      internalPath: "/travel",
    },
  },
  interests: {
    accommodation: {
      keyword: "accommodation",
      url: "https://www.japan-guide.com/e/e2025.html",
      internalPath: "/travel",
    },
    food: {
      keyword: "food",
      url: "https://www.worldtravelguide.net/guides/asia/japan/food-and-drink/",
      internalPath: "/travel",
    },
    thingsToDo: {
      keyword: "things to do",
      url: "https://traveltriangle.com/blog/things-to-do-in-japan/",
      internalPath: "/travel",
    },
    culture: {
      keyword: "culture",
      url: "https://www.insidejapantours.com/japanese-culture/",
      internalPath: "/travel",
    },
  },
};

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  // Disable the browser's default scroll restoration to ensure the page
  // always loads at the top.
  useEffect(() => {
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Scroll to the top whenever the location changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Function to close the mobile menu
  const closeMenu = () => setIsOpen(false);

  // Handle search input
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.toLowerCase();

    // Check courses
    for (const course in searchData.courses) {
      if (query.includes(searchData.courses[course].keyword)) {
        if (searchData.courses[course].url) {
          window.open(searchData.courses[course].url, "_blank");
        }
        navigate(searchData.courses[course].internalPath);
        setSearchQuery("");
        return;
      }
    }

    // Check destinations
    for (const destination in searchData.destinations) {
      if (query.includes(searchData.destinations[destination].keyword)) {
        if (searchData.destinations[destination].url) {
          window.open(searchData.destinations[destination].url, "_blank");
        }
        navigate(searchData.destinations[destination].internalPath);
        setSearchQuery("");
        return;
      }
    }

    // Check interests
    for (const interest in searchData.interests) {
      if (query.includes(searchData.interests[interest].keyword)) {
        if (searchData.interests[interest].url) {
          window.open(searchData.interests[interest].url, "_blank");
        }
        navigate(searchData.interests[interest].internalPath);
        setSearchQuery("");
        return;
      }
    }

    // Fallback if no match
    alert(
      `No results found for "${searchQuery}". Try "JLPT," "Tokyo," or "culture."`
    );
    setSearchQuery("");
  };

  const mobileNavLinkStyle =
    "flex items-center whitespace-nowrap p-3 rounded-lg text-base font-medium text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors";

  return (
    <header className="relative z-50">
      <nav className="fixed top-0 left-0 z-40 w-full h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 overflow-x-hidden">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className="flex items-center gap-1"
                onClick={closeMenu}
              >
                <img
                  src="/Home_Icon.png"
                  alt="Nihongo Journey Logo"
                  className="h-16 w-16 sm:h-14 sm:w-14 md:h-12 md:w-12 lg:h-14 lg:w-14 object-contain"
                />
                <span className="text-base sm:text-lg md:text-lg lg:text-lg font-semibold text-black font-logo">
                  Nihongo Journey
                </span>
              </Link>
            </div>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-7">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link
                      to="/"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "rounded-full"
                      )}
                    >
                      Home
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link
                      to="/learn"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "rounded-full"
                      )}
                    >
                      Learn
                    </Link>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <Link
                      to="/places"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "rounded-full"
                      )}
                    >
                      Places
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link
                      to="/areas"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "rounded-full"
                      )}
                    >
                      Areas
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <Link
                      to="/contact"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "rounded-full"
                      )}
                    >
                      Contact
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <br />
              <form
                onSubmit={handleSearch}
                className="relative w-full max-w-xs sm:max-w-sm"
              >
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-12 pr-4 py-2 rounded-full bg-slate-100 text-gray-800 placeholder-gray-400 shadow-sm border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-200"
                />
                <Button
                  type="submit"
                  variant="ghost"
                  size="icon"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full text-gray-500 hover:text-blue-600 transition-colors"
                >
                  <Search size={18} />
                </Button>
              </form>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
              >
                {isOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
            onClick={closeMenu}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{
                x: "100%",
                transition: { ease: "easeIn", duration: 0.25 },
              }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="fixed top-0 right-0 h-full w-full max-w-xs bg-white dark:bg-gray-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center px-3 py-4 border-b dark:border-gray-700">
                <span className="font-bold text-lg">Menu</span>
                <Button variant="ghost" size="icon" onClick={closeMenu}>
                  <X className="h-6 w-6" />
                </Button>
              </div>
              <div className="p-4 overflow-y-auto h-[calc(100vh-64px)]">
                <nav className="flex flex-col gap-2">
                  <Link
                    to="/"
                    onClick={closeMenu}
                    className={mobileNavLinkStyle}
                  >
                    <Home className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Home</span>
                  </Link>
                  <Link
                    to="/learn"
                    onClick={closeMenu}
                    className={mobileNavLinkStyle}
                  >
                    <BookOpen className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Learn</span>
                  </Link>
                  <Link
                    to="/travel"
                    onClick={closeMenu}
                    className={mobileNavLinkStyle}
                  >
                    <Plane className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Travel</span>
                  </Link>
                  <Link
                    to="/places"
                    onClick={closeMenu}
                    className={mobileNavLinkStyle}
                  >
                    <MapPin className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Places</span>
                  </Link>
                  <Link
                    to="/areas"
                    onClick={closeMenu}
                    className={mobileNavLinkStyle}
                  >
                    <Map className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Areas</span>
                  </Link>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className={mobileNavLinkStyle}
                  >
                    <Mail className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Contact</span>
                  </Link>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive spacer for fixed navbars */}
      <div className="h-16"></div>
    </header>
  );
};

export default Navbar;
