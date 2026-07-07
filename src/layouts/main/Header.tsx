import Logos from "../../assets/logos/import-images";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { SiFacebook, SiTelegram, SiWhatsapp } from "react-icons/si";

const MotionLink = motion(Link);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className=" bg-[#232327]  w-full relative">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 mx-auto max-w-7xl py-2">
        {/* Logo - toujours visible */}
        <div className="flex items-center content-center">
          <img
            src={Logos.logo1}
            alt="tbl"
            className="w-12 h-12 text-[#5080E9] sm:w-14 sm:h-14 md:w-16 md:h-16 object-center"
          />
        </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:block">
          <ul className="text-base text-white font-medium flex items-center gap-4">
            <Link
              to=""
              className="  hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33] p-2  "
            >
              Home
            </Link>
            <Link
              to=""
              className="hover:border-2 hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33] p-2"
            >
              About
            </Link>
            <Link
              to=""
              className="hover:border-2 hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33] p-2"
            >
              Services
            </Link>
            <Link
              to=""
              className=" p-2 hover:border-2 hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33]"
            >
              Portfolio
            </Link>
            <Link
              to=""
              className="hover:border-2 hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33] p-2"
            >
              Blog
            </Link>
            <Link
              to=""
              className="hover:border-2 hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33] p-2"
            >
              Projet
            </Link>
            <Link
              to=""
              className="hover:border-2 hover:border-[#2F2F33] hover:px-6 hover:py-2 hover:rounded-4xl  hover:bg-[#2F2F33] p-2"
            >
              Contact
            </Link>

            {/* Icônes sociales */}
            <ul className="flex gap-4 ml-4">
              <MotionLink
                to=""
                className="border px-2 py-2 rounded-full border-gray-900 bg-gray-900 inline-flex"
                whileHover={{
                  scale: [null, 1.05, 1.15],
                  backgroundColor: "#0C5534",
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  scale: {
                    duration: 0.8,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeInOut"],
                  },
                }}
              >
                <SiFacebook className="h-4 w-4 text-white" />
              </MotionLink>

              <MotionLink
                to=""
                className="border px-2 py-2 rounded-full border-gray-900 bg-gray-900 inline-flex"
                whileHover={{
                  scale: [null, 1.05, 1.15],
                  backgroundColor: "#0C5534",
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  scale: {
                    duration: 0.8,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeInOut"],
                  },
                }}
              >
                <SiWhatsapp className="h-4 w-4 text-white" />
              </MotionLink>

              <MotionLink
                to=""
                className="px-2 py-2 border rounded-full border-gray-900 bg-gray-900 inline-flex"
                whileHover={{
                  scale: [null, 1.05, 1.15],
                  backgroundColor: "#0C5534",
                }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  scale: {
                    duration: 0.8,
                    times: [0, 0.6, 1],
                    ease: ["easeInOut", "easeInOut"],
                  },
                }}
              >
                <SiTelegram className="h-4 w-4 text-white" />
              </MotionLink>
            </ul>
          </ul>
        </nav>

        {/* Bouton Menu Burger Mobile */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-[#0C5534] p-2 rounded-lg hover:bg-gray-800  duration-300 ease-in-out transition-colors"
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Backdrop */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Menu Sidebar Mobile */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isMenuOpen ? 0 : "-100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="md:hidden fixed top-0 left-0 h-screen w-1/2 bg-black z-50 overflow-y-auto"
      >
        <div className="flex flex-col h-full">
          {/* Header du menu avec logo et bouton fermer */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <img src={Logos.logo1} alt="logo" className="w-8 h-8" />
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-white p-1 hover:bg-gray-800 rounded transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation links */}
          <nav className=" w-full h-full bg-[#141414] ">
            <ul className="space-y-6">
              <li className="border-b border-gray-800 px-6 py-3">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  HOME
                </Link>
              </li>
              <li className="border-b border-gray-800 px-6 py-3">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  SERVICES
                </Link>
              </li>
              <li className="border-b border-gray-800 px-6 py-3">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  PORTFOLIO
                </Link>
              </li>
              <li className="border-b border-gray-800 px-6 py-3">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  RESUME
                </Link>
              </li>
              <li className="border-b px-6 py-3 border-gray-800">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  PRICING
                </Link>
              </li>
              <li className="border-b px-6 py-3 border-gray-800">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  BLOG
                </Link>
              </li>
              <li className="border-b border-gray-800 px-6 py-3">
                <Link
                  to=""
                  className="text-gray-300 font-semibold hover:text-[#0C5534] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  CONTACT
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
