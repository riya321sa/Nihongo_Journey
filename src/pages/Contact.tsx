import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Globe,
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
      const response = await fetch("https://formspree.io/xnnonand", {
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
    <div className="min-h-screen select-none">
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
               hover:bg-white/20 hover:scale-105 inline-flex items-center gap-2 select-none"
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
        <div className="max-w-sm mx-auto">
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
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-glass overflow-hidden p-4 sm:p-8 md:p-10 border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="Your full name"
                  required
                />
              </div>

              {/* Query */}
              <div>
                <label
                  htmlFor="query"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Query
                </label>
                <input
                  id="query"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="Enter your query topic"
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
                  required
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
                  rows={4}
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
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2 disabled:opacity-70"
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
      <section id="contact" className="py-16 px-4 bg-gray-50 select-none">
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
                  <span>Raj Soni - LinkedIn</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/riya-saini-5096b9236/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Linkedin className="text-[#0077B5] h-5 w-5" />
                  <span>Riya Saini - LinkedIn</span>
                </a>
                <a
                  href="https://raj-soni-portfolio-site.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-1 py-1 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  <Globe className="text-[#0077B5] h-5 w-5" />
                  <span>Portfolio Site</span>
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 w-11/12 mx-auto border border-gray-200 select-none"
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
                  href="https://chat.whatsapp.com/JXg1NAqgCKe6QPlr7K5xEq?mode=wwc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Join India-Japan WhatsApp Group 1
                </a>
                <a
                  href="https://chat.whatsapp.com/JZu3yXhmwqMCoFxc9XZvKM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-1 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center text-sm"
                >
                  Join India-Japan WhatsApp Group 2
                </a>
                <a
                  href="https://wa.me/qr/MSECXIUNBVMMC1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full gap-2 px-5 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg transition-all duration-300 text-base"
                  title="Contact via WhatsApp"
                >
                  {/* Inline WhatsApp SVG */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    className="w-6 h-6 select-none"
                  >
                    <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.646 1.934 6.646L4 29l7.646-1.934A12.96 12.96 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.953 0-3.857-.512-5.523-1.482l-.393-.229-4.537 1.147 1.147-4.537-.229-.393A10.96 10.96 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.507-7.507c-.301-.15-1.779-.877-2.054-.977-.275-.099-.475-.149-.675.15-.199.299-.775.977-.951 1.176-.175.199-.349.224-.649.075-.301-.15-1.271-.469-2.423-1.495-.896-.799-1.504-1.787-1.682-2.088-.175-.299-.019-.46.131-.609.134-.134.299-.349.449-.524.149-.175.199-.299.299-.498.099-.199.05-.374-.025-.524-.075-.149-.675-1.629-.924-2.229-.244-.587-.492-.507-.675-.517l-.575-.012c-.199 0-.524.075-.799.374-.274.299-1.047 1.023-1.047 2.495 0 1.472 1.072 2.897 1.221 3.096.149.199 2.112 3.229 5.117 4.393.716.309 1.274.494 1.71.632.719.229 1.374.197 1.89.119.576-.086 1.779-.726 2.031-1.427.252-.701.252-1.302.176-1.427-.075-.125-.274-.199-.575-.349z" />
                  </svg>
                  Contact on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Monetization Ideas Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-indigo-600 via-indigo-600 to-indigo-600 text-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading */}
          <SectionHeading
            title="📢 Collaboration Opportunities"
            subtitle="Grow your reach with Nihongo Journey"
            className="mb-10 text-white text-center"
            center={true}
          />

          <div className="space-y-8">
            {/* Language Institutes Section */}
            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02] border border-white/30">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                🎓 Japanese Language Institutes
              </h3>
              <p className="text-gray-200 mb-5">
                Don’t have a website? No worries! We’ll create a{" "}
                <span className="font-semibold text-yellow-300">
                  dedicated webpage
                </span>{" "}
                for your institute inside Nihongo Journey. List your{" "}
                <strong>courses, schedules, and promotions</strong> and reach
                thousands of Japanese learners preparing for JLPT or cultural
                programs.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>✅ Featured in our “Language Schools” directory</li>
                <li>📍 SEO-optimized for better Google visibility</li>
                <li>📞 Direct student inquiries & enrollments</li>
              </ul>

              {/* Pricing Options */}
              <div className="mt-6 space-y-2">
                <p className="text-yellow-300 font-semibold">
                  💰 Pricing Plans:
                </p>
                <ul className="space-y-1 text-gray-200">
                  <li>
                    📅 1 Month: <span className="font-bold">₹500</span>
                  </li>
                  <li>
                    📅 3 Months: <span className="line-through">₹1500</span>{" "}
                    <span className="font-bold text-green-300">₹1300</span>
                  </li>
                  <li>
                    📅 6 Months: <span className="line-through">₹3000</span>{" "}
                    <span className="font-bold text-green-300">₹2700</span>
                  </li>
                  <li>
                    📅 12 Months: <span className="line-through">₹6000</span>{" "}
                    <span className="font-bold text-green-300">₹5000</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Travel Agencies Section */}
            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02] border border-white/30">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                ✈️ Japanese Travel Agencies
              </h3>
              <p className="text-gray-200 mb-5">
                Attract global travelers by showcasing your{" "}
                <strong>tours, packages, and itineraries</strong> on Nihongo
                Journey. Even if you don’t have your own site, we’ll build you a{" "}
                <span className="font-semibold text-yellow-300">
                  custom travel page
                </span>{" "}
                to boost visibility and get more bookings.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>🏯 Showcase tours with images & details</li>
                <li>🌐 Reach international tourists exploring Japan</li>
                <li>📊 Performance analytics included</li>
              </ul>

              {/* Pricing Options */}
              <div className="mt-6 space-y-2">
                <p className="text-yellow-300 font-semibold">
                  💰 Pricing Plans:
                </p>
                <ul className="space-y-1 text-gray-200">
                  <li>
                    📅 1 Month: <span className="font-bold">₹1000</span>
                  </li>
                  <li>
                    📅 3 Months: <span className="line-through">₹3000</span>{" "}
                    <span className="font-bold text-green-300">₹2700</span>
                  </li>
                  <li>
                    📅 6 Months: <span className="line-through">₹6000</span>{" "}
                    <span className="font-bold text-green-300">₹5000</span>
                  </li>
                  <li>
                    📅 12 Months: <span className="line-through">₹12000</span>{" "}
                    <span className="font-bold text-green-300">₹10000</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Extra Services */}
            <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02] border border-white/30">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                💎 Why Collaborate With Us?
              </h3>
              <p className="text-gray-200 mb-5">
                Nihongo Journey is more than a website, it’s a growing{" "}
                <strong>
                  community hub for Japanese culture, travel, and learning
                </strong>
                . By partnering, you gain:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>📖 Access to Japanese learners worldwide</li>
                <li>✈️ Targeted audience of travelers & students</li>
                <li>🗣️ Brand credibility & online presence</li>
                <li>🚀 Affordable digital growth for your business</li>
              </ul>
              {/* WhatsApp Contact Button */}
              <div className="mt-8 flex justify-center">
                <a
                  href="https://wa.me/qr/MSECXIUNBVMMC1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg transition-all duration-300 text-base"
                  title="Contact via WhatsApp"
                >
                  {/* Inline WhatsApp SVG */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.646 1.934 6.646L4 29l7.646-1.934A12.96 12.96 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.953 0-3.857-.512-5.523-1.482l-.393-.229-4.537 1.147 1.147-4.537-.229-.393A10.96 10.96 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.507-7.507c-.301-.15-1.779-.877-2.054-.977-.275-.099-.475-.149-.675.15-.199.299-.775.977-.951 1.176-.175.199-.349.224-.649.075-.301-.15-1.271-.469-2.423-1.495-.896-.799-1.504-1.787-1.682-2.088-.175-.299-.019-.46.131-.609.134-.134.299-.349.449-.524.149-.175.199-.299.299-.498.099-.199.05-.374-.025-.524-.075-.149-.675-1.629-.924-2.229-.244-.587-.492-.507-.675-.517l-.575-.012c-.199 0-.524.075-.799.374-.274.299-1.047 1.023-1.047 2.495 0 1.472 1.072 2.897 1.221 3.096.149.199 2.112 3.229 5.117 4.393.716.309 1.274.494 1.71.632.719.229 1.374.197 1.89.119.576-.086 1.779-.726 2.031-1.427.252-.701.252-1.302.176-1.427-.075-.125-.274-.199-.575-.349z" />
                  </svg>
                  Contact on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BackToTopButton size="small" />
    </div>
  );
};

export default ContactPage;
