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

const searchableItems = [
  // Most specific first
  // Courses
  {
    regex: /n1|jlpt 1|jlpt n1/i,
    url: "https://drive.google.com/file/d/1Xhu7BJV7Iur5MFTCR7icvQnQRzaY2NQ_/view?usp=sharing",
    internalPath: "/learn",
  },
  {
    regex: /n2|jlpt 2|jlpt n2/i,
    url: "https://drive.google.com/file/d/1Xq3abGiV4yR0ZMk6pII1UN_46xxQbPAJ/view?usp=drive_link",
    internalPath: "/learn",
  },
  {
    regex: /n3|jlpt 3|jlpt n3/i,
    url: "https://drive.google.com/file/d/1ZpJrnG593XgiUcqtu7VMwWgZAtybzlOQ/view?usp=sharing",
    internalPath: "/learn",
  },
  {
    regex: /n4|jlpt 4|jlpt n4/i,
    url: "https://drive.google.com/file/d/1UJYOGGcGOTv8_N7Slk0D8EEfW94Vf5dw/view?usp=drivesdk",
    internalPath: "/learn",
  },
  {
    regex: /n5|jlpt 5|jlpt n5/i,
    url: "https://drive.google.com/file/d/1VKWTSLRO441fbNuicU8OkVYoU_htGBYZ/view?usp=drivesdk",
    internalPath: "/learn",
  },
  {
    regex: /beginner|newbie|from scratch/i,
    url: "https://drive.google.com/file/d/1VNqheM7AI1TYL-Mow3mCHcCXPL_mk-nw/view?usp=sharing",
    internalPath: "/learn",
  },
  {
    regex: /alphabet|hiragana|katakana|kanji|writing/i,
    url: "https://drive.google.com/file/d/1_FgeXtrY8S-JRY7rhC3uIxyKxQGHYeVK/view?usp=sharing",
    internalPath: "/learn",
  },

  // Destinations
  {
    regex: /tokyo/i,
    url: "https://www.japan-guide.com/e/e2164.html",
    internalPath: "/travel",
  },
  {
    regex: /osaka/i,
    url: "https://www.japan-guide.com/e/e2157.html",
    internalPath: "/travel",
  },
  {
    regex: /yokohama/i,
    url: "https://www.japan-guide.com/e/e2156.html",
    internalPath: "/travel",
  },
  {
    regex: /kyoto/i,
    url: "https://www.japan-guide.com/e/e2158.html",
    internalPath: "/travel",
  },
  {
    regex: /saitama/i,
    url: "https://en.japantravel.com/saitama",
    internalPath: "/travel",
  },
  {
    regex: /hiroshima/i,
    url: "https://www.japan-guide.com/e/e2160.html",
    internalPath: "/travel",
  },
  {
    regex: /sendai/i,
    url: "https://www.japan-guide.com/e/e5150.html",
    internalPath: "/travel",
  },
  {
    regex: /sapporo/i,
    url: "https://www.japan-guide.com/e/e2163.html",
    internalPath: "/travel",
  },
  {
    regex: /nagasaki/i,
    url: "https://www.japan-guide.com/e/e2162.html",
    internalPath: "/travel",
  },
  {
    regex: /nara/i,
    url: "https://www.japan-guide.com/e/e2165.html",
    internalPath: "/travel",
  },

  // Interests
  {
    regex: /accommodation|hotel|stay|ryokan/i,
    url: "https://www.japan-guide.com/e/e2025.html",
    internalPath: "/travel",
  },
  {
    regex: /food|eat|restaurant|cuisine|ramen|sushi/i,
    url: "https://www.worldtravelguide.net/guides/asia/japan/food-and-drink/",
    internalPath: "/travel",
  },
  {
    regex: /things to do|activities|attractions|what to do/i,
    url: "https://traveltriangle.com/blog/things-to-do-in-japan/",
    internalPath: "/travel",
  },
  {
    regex: /culture|tradition|etiquette|festival|matsuri/i,
    url: "https://www.insidejapantours.com/japanese-culture/",
    internalPath: "/travel",
  },

  // General Pages (less specific, so they go last)
  { regex: /learn|study|course|lesson|jlpt|language/i, internalPath: "/learn" },
  {
    regex: /travel|trip|destination|city|cities|guide|tour/i,
    internalPath: "/travel",
  },
  {
    regex: /place|places|iconic|landmark|spot|location/i,
    internalPath: "/places",
  },
  {
    regex: /area|areas|region|hokkaido|kanto|kansai|prefecture/i,
    internalPath: "/areas",
  },
  {
    regex: /contact|connect|community|whatsapp|social|help/i,
    internalPath: "/contact",
  },
  { regex: /home|main|index/i, internalPath: "/" },
];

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

  const normalizedPathname = location.pathname.endsWith('/') && location.pathname !== '/'
    ? location.pathname.slice(0, -1)
    : location.pathname;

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

    for (const item of searchableItems) {
      if (item.regex.test(query)) {
        if (item.url) {
          window.open(item.url, "_blank");
        }
        navigate(item.internalPath);
        setSearchQuery("");
        return;
      }
    }

    // Fallback if no match
    alert(`Please try to take help from the Assistant`);
    setSearchQuery("");
  };

  const mobileNavLinkStyle =
    "flex items-center whitespace-nowrap p-3 rounded-lg text-base font-medium text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors";

  return (
    <header className="relative z-50">
      <nav className="fixed top-0 left-0 z-40 w-full h-14 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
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
                  className="h-14 w-16 sm:h-14 sm:w-14 md:h-12 md:w-12 lg:h-14 lg:w-14 object-contain"
                />
                <span className="text-base sm:text-lg md:text-lg lg:text-lg font-semibold text-black font-logo">
                  Nihongo Journey
                </span>
              </Link>
            </div>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-4">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link
                      to="/"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "rounded-full",
                        normalizedPathname === "/"
                          ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                          : ""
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
                        "rounded-full",
                        normalizedPathname === "/learn"
                          ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                          : ""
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
                        "rounded-full",
                        normalizedPathname === "/places"
                          ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                          : ""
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
                        "rounded-full",
                        normalizedPathname === "/areas"
                          ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                          : ""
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
                        "rounded-full",
                        normalizedPathname === "/contact"
                          ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                          : ""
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
                className="relative flex w-full items-center"
              >
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full rounded-full border border-gray-300 bg-slate-100 py-2 pl-10 pr-16 text-gray-800 shadow-sm placeholder:text-gray-400 transition-all duration-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <div className="absolute left-3 text-gray-500">
                  <Search size={18} />
                </div>
                <Button
                  type="submit"
                  className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 px-4 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:scale-105 hover:shadow-lg"
                >
                  Go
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
              className="fixed top-0 right-0 h-full w-full max-w-[200px] bg-white dark:bg-gray-900 shadow-2xl"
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
                    onClick={() => { closeMenu(); }}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : ""
                    )}
                  >
                    <Home className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Home</span>
                  </Link>
                  <Link
                    to="/learn"
                    onClick={() => { closeMenu(); }}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/learn"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : ""
                    )}
                  >
                    <BookOpen className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Learn</span>
                  </Link>
                  <Link
                    to="/travel"
                    onClick={() => { closeMenu(); }}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/travel"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : ""
                    )}
                  >
                    <Plane className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Travel</span>
                  </Link>
                  <Link
                    to="/places"
                    onClick={() => { closeMenu(); }}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/places"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : ""
                    )}
                  >
                    <MapPin className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Places</span>
                  </Link>
                  <Link
                    to="/areas"
                    onClick={() => { closeMenu(); }}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/areas"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : ""
                    )}
                  >
                    <Map className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Areas</span>
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => { closeMenu(); }}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/contact"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : ""
                    )}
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
      <div className="h-14"></div>
    </header>
  );
};

export default Navbar;