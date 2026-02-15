import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Globe,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-japan-navy to-black text-white pt-14 pb-8 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12">
          {/* Column 1: About */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/Home_Icon.png"
                alt="Nihongo Journey Logo"
                className="h-12 w-12 rounded-xl shadow-lg"
              />
              <span className="text-lg sm:text-xl font-bold tracking-wide">
                Nihongo Journey
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Explore Japan through its language and culture. Whether traveling
              or learning, we’ll guide you every step of the way.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/learn", label: "Learn Japanese" },
                { to: "/travel", label: "Travel Guide" },
                { to: "/places", label: "Famous Places" },
                { to: "/areas", label: "Japan Areas" },
                { to: "/cuisine", label: "Japanese Food" },
                { to: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-gray-400 hover:text-japan-sakura transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Community */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">
              Community
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://chat.whatsapp.com/JXg1NAqgCKe6QPlr7K5xEq?mode=wwc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-japan-sakura transition-colors duration-200 select-none"
                >
                  WhatsApp Group 1
                </a>
              </li>
              <li>
                <a
                  href="https://chat.whatsapp.com/JZu3yXhmwqMCoFxc9XZvKM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-japan-sakura transition-colors duration-200 select-none"
                >
                  WhatsApp Group 2
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/IndianEmbTokyo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-japan-sakura transition-colors duration-200 select-none"
                >
                  Embassy of India in Japan
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/JapaninIndia?t=WqjLOH1_H8Y1u0ZioPMNAQ&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-japan-sakura transition-colors duration-200 select-none"
                >
                  Embassy of Japan in India
                </a>
              </li>
              <li>
                <a
                  href="https://raj-soni-portfolio-site.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-japan-sakura transition-colors duration-200 select-none"
                >
                  Developer's Portfolio
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">
              Follow Us
            </h3>
            <div className="flex flex-wrap gap-3">
              {[
                {
                  href: "https://m.facebook.com/profile.php/?id=100041870123408",
                  label: "Facebook",
                  icon: <Facebook size={20} />,
                },
                {
                  href: "https://www.instagram.com/lucky_sonicosmos/",
                  label: "Instagram",
                  icon: <Instagram size={20} />,
                },
                {
                  href: "https://x.com/LuckySonicosmos?t=QMS4G46Ai_jBZJ9LVjSyhg&s=09",
                  label: "Twitter",
                  icon: <Twitter size={20} />,
                },
                {
                  href: "https://www.linkedin.com/in/raj-anand-soni-037541212",
                  label: "LinkedIn",
                  icon: <Linkedin size={20} />,
                },
                {
                  href: "https://raj-soni-portfolio-site.netlify.app",
                  label: "Portfolio Site",
                  icon: <Globe size={20} />,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-200 select-none"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs sm:text-sm text-gray-400">
            © {new Date().getFullYear()} Nihongo Journey. All Rights Reserved.
          </p>
          <p className="text-xs sm:text-sm text-white mt-2">
            Made with ❤️ in India by{" "}
            <a
              href="https://www.linkedin.com/in/raj-anand-soni-037541212"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-gray-300 select-none"
            >
              Raj Soni
            </a>{" "}
            and{" "}
            <a
              href="https://www.linkedin.com/in/riya-saini-5096b9236/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-gray-300 select-none"
            >
              Riya Saini
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
