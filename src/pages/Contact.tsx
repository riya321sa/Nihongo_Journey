import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Send,
  Loader2,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import BackToTopButton from "../components/BackToTopButton";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactNumber, setContactNumber] = useState("");

  // Handle form submission with Formspree
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = {
      name,
      query,
      message,
      contactNumber,
    };
    try {
      const response = await fetch("https://formspree.io/f/xaneodjg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast({
          title: "Message Sent Successfully",
          description:
            "Thank you for contacting us. We'll respond to your query soon!",
        });
        // Reset form fields on success
        setName("");
        setQuery("");
        setMessage("");
        setContactNumber("");
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description:
          "There was an error sending your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1526400473556-aac12354f3db?ixlib=rb-4.0.3&auto=format&fit=crop&w=2574&q=80"
            alt="Japan Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-2xl md:text-4xl font-bold mb-4 animate-fade-in">
            Contact Us
          </h1>
          <p className="text-sm md:text-lg max-w-2xl mx-auto animate-fade-in-up">
            Have questions or suggestions? We'd love to hear from you!
          </p>
          {/* Indians in Japan Button */}
          <div className="mt-8 flex justify-center">
            <a
              href="/indians-in-japan"
              className="px-4 py-2 text-sm font-medium rounded-lg 
               bg-white/10 backdrop-blur-md border border-white/20 
               text-white shadow-md transition-all duration-300 
               hover:bg-white/20 hover:scale-105 inline-flex items-center gap-2"
            >
              Indians in Japan
              {/* Animated Arrow */}
              <svg
                className="w-4 h-4 text-white transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-md mx-auto">
          {/* Reduced width of the container */}
          {/* Centered Heading with Animated Underline */}
          <div className="text-center mb-8">
            <motion.h2
              className="text-2xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Get in Touch
            </motion.h2>

            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <p className="text-sm sm:text-base text-gray-600 mb-2 whitespace-normal md:whitespace-nowrap">
                Please feel free to contact us with any questions or feedback.
              </p>
              <p className="text-sm text-gray-500 mb-2 whitespace-normal md:whitespace-nowrap">
                Requests in Japanese or English will be responded to quicker.
              </p>
            </motion.div>

            {/* Animated Red Underline */}
            <motion.div
              className="relative mt-6 h-1 overflow-hidden rounded-full"
              animate={{
                width: ["0%", "100%", "1%"], // Smooth pulsating width
              }}
              transition={{
                repeat: Infinity,
                duration: 5, // smoother, slower pulse
                repeatDelay: 1, // shorter pause
                ease: "easeInOut",
              }}
            >
              {/* Gradient underline */}
              <div className="absolute h-full w-full bg-gradient-to-r from-red-600 via-red-400 to-red-600">
                {/* Left glowing dot */}
                <motion.div
                  className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_12px_3px_rgba(239,68,68,0.7)]"
                  animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.8, 1, 0.8] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                />
                {/* Right glowing dot */}
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_12px_3px_rgba(239,68,68,0.7)]"
                  animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.8, 1, 0.8] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                    delay: 0.3, // slight offset for variation
                  }}
                />
              </div>
            </motion.div>
          </div>
          {/* Form */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden p-6 sm:p-8 md:p-10 border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="Your full name"
                  required
                />
              </div>

              {/* Query Topic */}
              <div>
                <label
                  htmlFor="query"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Query Topic
                </label>
                <input
                  id="query"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="Topic of your inquiry"
                  required
                />
              </div>

              {/* Contact Number */}
              <div>
                <label
                  htmlFor="contactNumber"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Contact Number
                </label>
                <input
                  id="contactNumber"
                  type="tel"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="Your phone number"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition resize-none"
                  placeholder="Please enter your message..."
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      Send Message <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ContactSection */}
      <section id="contact" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              {"Connect with us"}
            </h2>
            <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
              Follow us on social media or join our community groups.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-lg mx-auto lg:max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 w-11/12 mx-auto"
            >
              <h3 className="text-1xl font-semibold mb-4 text-center">
                {"Social Media"}
              </h3>
              <div className="space-y-4 text-center">
                <a
                  href="https://m.facebook.com/profile.php/?id=100041870123408&name=xhp_nt__fb__action__open_user"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Facebook className="text-[#1877F2] h-5 w-5" />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/lucky_sonicosmos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Instagram className="text-[#E4405F] h-5 w-5" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://x.com/LuckySonicosmos?t=QMS4G46Ai_jBZJ9LVjSyhg&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Twitter className="text-[#1DA1F2] h-5 w-5" />
                  <span>Twitter</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/raj-anand-soni-037541212"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Linkedin className="text-[#0077B5] h-5 w-5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://youtube.com/@rajsoni1406?si=1RpgG_ktew93t2nX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Youtube className="text-[#FF0000] h-5 w-5" />
                  <span>YouTube</span>
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 w-11/12 mx-auto"
            >
              <h3 className="text-1xl font-semibold mb-4 text-center">
                {"Community Groups"}
              </h3>
              <div className="space-y-4">
                <a
                  href="https://rajsoni06.github.io/My_Site/My_Site.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Connect with us
                </a>
                <a
                  href="https://x.com/IndianEmbTokyo?s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Embassy of India in Japan
                </a>
                <a
                  href="https://x.com/JapaninIndia?t=WqjLOH1_H8Y1u0ZioPMNAQ&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Embassy of Japan in India
                </a>
                <a
                  href="https://chat.whatsapp.com/JZu3yXhmwqMCoFxc9XZvKM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Join India-Japan WhatsApp Group
                </a>
                <a
                  href="https://wa.me/qr/MSECXIUNBVMMC1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Direct WhatsApp Message
                </a>
                <a
                  href="https://raj-soni-portfolio-site.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Raj Soni's Portfolio Site
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Monetization Ideas Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-indigo-600 via-indigo-800 to-indigo-950 text-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading */}
          <SectionHeading
            title="📢 Japanese Language Institutions"
            subtitle="Partner with us to grow your Japanese learning community!"
            className="mb-10 text-white text-center"
          />

          <div className="space-y-8">
            {/* Advertising Section */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                🎯 Japanese Language Institute Advertising
              </h3>
              <p className="text-gray-200 mb-5">
                Showcase your institute with banner ads, course listings, and
                special promotions — all for just{" "}
                <span className="font-semibold text-yellow-300">
                  ₹300/month
                </span>
                ! Attract students preparing for JLPT, cultural courses, and
                immersion programs.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>✅ Listed in our “Language Schools” Directory Page</li>
                <li>📍 Premium placement for maximum visibility</li>
                <li>📞 Direct engagement with students</li>
              </ul>
            </div>

            {/* Affiliate Marketing */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                🤝 Affiliate Marketing Partnerships
              </h3>
              <p className="text-gray-200 mb-5">
                Collaborate with us to promote Japan-related products and
                services.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>📚 Textbooks & learning materials</li>
                <li>🏨 Travel bookings (flights, hotels, JR Pass)</li>
                <li>📱 Language learning apps</li>
                <li>🔐 VPNs for Japanese content</li>
              </ul>
            </div>

            {/* Premium Content & Services */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                💎 Premium Content & Services
              </h3>
              <p className="text-gray-200 mb-5">
                Unlock exclusive resources for our premium members:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>📖 JLPT Study Guides & Practice Tests</li>
                <li>✈️ Personalized Japan Travel Itineraries</li>
                <li>🗣️ Language Exchange with Native Speakers</li>
                <li>🎓 Live Online Tutoring</li>
              </ul>
            </div>

            {/* Google AdSense & Digital Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]">
                <h3 className="text-2xl font-bold mb-4">💰 Google AdSense</h3>
                <p className="text-gray-200">
                  Place strategic ads across the website to generate consistent
                  passive income while maintaining a smooth user experience.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]">
                <h3 className="text-2xl font-bold mb-4">📂 Digital Products</h3>
                <p className="text-gray-200">
                  Offer downloadable e-books, flashcards, JLPT vocab lists, and
                  Japan travel guides for learners and explorers.
                </p>
              </div>
            </div>

            {/* Japan Tour Partnerships */}
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02]">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                🌏 Japan Tour Partnerships
              </h3>
              <p className="text-gray-200 mb-5">
                Partner with Japan travel experts to offer immersive tour
                packages while earning referral commissions.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>
                  🎎 Cultural Tours – Tea ceremonies, calligraphy, samurai
                  training
                </li>
                <li>
                  🗾 Language Immersion Programs – Learn Japanese in Japan
                </li>
                <li>
                  🍣 Specialized Tours – Anime, gastronomy, crafts, and more
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <BackToTopButton size="small" />
    </div>
  );
};

export default ContactPage;
