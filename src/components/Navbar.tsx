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
  LogOut,
  Utensils,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useAuthModal } from "../contexts/AuthModalContext";

interface SearchableItem {
  regex: RegExp;
  internalPath: string;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { openModal } = useAuthModal();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth).catch((error) => console.error("Logout Error:", error));
  };

  const normalizedPathname =
    location.pathname.endsWith("/") && location.pathname !== "/"
      ? location.pathname.slice(0, -1)
      : location.pathname;

  useEffect(() => {
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setIsOpen(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.toLowerCase();

    const searchableItems: SearchableItem[] = [
      { regex: /home/i, internalPath: "/" },
      {
        regex:
          /learn|teach|courses|course|study|jlpt|N5|N4|N3|N2|N1|learning|language/i,
        internalPath: "/learn",
      },
      { regex: /language course/i, internalPath: "/learn/language-course" },
      {
        regex:
          /travel|cities|city|tokyo|yokohama|sapporo|nagoya|fukuoka|destinations|destination|transportation guide|transportation|prefectures|subway|japan/i,
        internalPath: "/travel",
      },
      {
        regex:
          /places|places|bullet train|train|okinawa|kyoto|mount fuji|fushimi inari shrine|osaka|nara|tokyo skytree|dotonbori|hokkaido|chubu|chugoku|kansai|kanto|shikoku|tohoku/i,
        internalPath: "/places",
      },
      { regex: /areas|area/i, internalPath: "/areas" },
      {
        regex:
          /cuisine|food|fooding|foods|eat|eating|eatables|ramen|sushi|tempura|udon|soba|yakitori|sashimi|gyoza|tonkatsu|kare raisu|okonomiyaki|shabu-shabu|sukiyaki|miso soup|onigiri|takoyaki|unagi|yakisoba/i,
        internalPath: "/cuisine",
      },
      {
        regex:
          /contact|whatsapp|connect|collabrate|collaboration|call|social media|community/i,
        internalPath: "/contact",
      },
      {
        regex: /indians|india|indians in japan/i,
        internalPath: "/indians-in-japan",
      },
    ];

    for (const item of searchableItems) {
      if (item.regex.test(query)) {
        navigate(item.internalPath);
        setSearchQuery("");
        return;
      }
    }

    alert(`Please try to take help from the Assistant`);
    setSearchQuery("");
  };

  const mobileNavLinkStyle =
    "flex items-center whitespace-nowrap p-3 rounded-lg text-base font-medium text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors";

  return (
    <header className="relative z-50 select-none">
      <nav className="fixed top-0 left-0 z-40 w-full h-14 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 select-none">
        <div className="w-full max-w-7xl mx-auto px-3 select-none">
          <div className="flex items-center justify-between h-14 select-none">
            <div className="flex-shrink-0 flex items-center mr-12 select-none">
              <Link
                to="/"
                className="flex items-center gap-1"
                onClick={closeMenu}
              >
                <img
                  src="/Home_Icon.png"
                  alt="Nihongo Journey Logo"
                  className="h-14 w-16 sm:h-14 sm:w-14 md:h-12 md:w-12 lg:h-14 lg:w-14 object-contain select-none"
                />
                <span className="text-base sm:text-lg md:text-lg lg:text-lg font-semibold text-black font-logo select-none">
                  Nihongo Journey
                </span>
              </Link>
            </div>

            <div className="hidden md:flex flex-grow items-center justify-between gap-4 select-none">
              <div className="flex items-center gap-4 select-none">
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
                            : "",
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
                            : "",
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
                            : "",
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
                            : "",
                        )}
                      >
                        Areas
                      </Link>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                      <Link
                        to="/cuisine"
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "rounded-full",
                          normalizedPathname === "/cuisine"
                            ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                            : "",
                        )}
                      >
                        Cuisine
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
                            : "",
                        )}
                      >
                        Contact
                      </Link>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
                <form
                  onSubmit={handleSearch}
                  className="relative flex w-full items-center"
                >
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full rounded-full border border-gray-300 bg-slate-100 py-2 pl-10 pr-16 text-gray-800 shadow-sm placeholder:text-gray-400 transition-all duration-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-400 select-none"
                  />
                  <div className="absolute left-3 text-gray-500 select-none">
                    <Search size={18} />
                  </div>
                  <Button
                    type="submit"
                    className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 px-4 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:scale-105 hover:shadow-lg select-none"
                  >
                    Go
                  </Button>
                </form>
              </div>
              <div className="flex items-center gap-2 ml-auto select-none">
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="flex items-center gap-2 rounded-full select-none"
                      >
                        <img
                          src={user.photoURL || "/placeholder.svg"}
                          alt={user.displayName || "User"}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="hidden sm:inline">
                          {user.displayName || "User"}
                        </span>
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="text-black hover:text-black focus:text-black select-none"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Logout</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <>
                    <Button
                      onClick={() => openModal("login")}
                      variant="outline"
                      className="rounded-full"
                    >
                      Login
                    </Button>
                    <Button
                      onClick={() => openModal("signup")}
                      className="rounded-full"
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none select-none"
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm select-none"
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
              className="fixed top-0 right-0 h-full w-full max-w-[250px] bg-white dark:bg-gray-900 shadow-2xl select-none"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center px-3 py-4 border-b dark:border-gray-700 select-none">
                <span className="font-bold text-lg">Menu</span>
                <Button variant="ghost" size="icon" onClick={closeMenu}>
                  <X className="h-6 w-6" />
                </Button>
              </div>
              <div className="p-4 overflow-y-auto h-[calc(100vh-64px)] select-none">
                <nav className="flex flex-col gap-2">
                  <Link
                    to="/"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <Home className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Home</span>
                  </Link>
                  <Link
                    to="/learn"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/learn"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <BookOpen className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Learn</span>
                  </Link>
                  <Link
                    to="/travel"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/travel"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <Plane className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Travel</span>
                  </Link>
                  <Link
                    to="/places"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/places"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <MapPin className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Places</span>
                  </Link>
                  <Link
                    to="/areas"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/areas"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <Map className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Areas</span>
                  </Link>
                  <Link
                    to="/cuisine"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/cuisine"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <Utensils className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Cuisine</span>
                  </Link>
                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className={cn(
                      mobileNavLinkStyle,
                      normalizedPathname === "/contact"
                        ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-blue-400"
                        : "",
                    )}
                  >
                    <Mail className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span>Contact</span>
                  </Link>
                  <div className="flex items-center gap-2 pt-4">
                    {user ? (
                      <Button
                        onClick={() => {
                          handleLogout();
                          closeMenu();
                        }}
                        variant="outline"
                        className="w-full"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => {
                            openModal("login");
                            closeMenu();
                          }}
                          variant="outline"
                          className="w-full"
                        >
                          Login
                        </Button>
                        <Button
                          onClick={() => {
                            openModal("signup");
                            closeMenu();
                          }}
                          className="w-full"
                        >
                          Sign Up
                        </Button>
                      </>
                    )}
                  </div>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-14"></div>
    </header>
  );
};

export default Navbar;
