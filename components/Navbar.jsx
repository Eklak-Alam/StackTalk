"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { 
  Home, 
  MessageCircle, 
  FileText, 
  Image, 
  Video, 
  LogIn, 
  UserPlus,
  Menu,
  X,
  User,
  LayoutDashboard
} from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  // All navigation items as separate links
  const navItems = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "AI Chat", href: "/ai-chat", icon: <MessageCircle size={18} /> },
    { name: "AI Image", href: "/ai-image", icon: <Image size={18} /> },
    { name: "AI Video", href: "/ai-video", icon: <Video size={18} /> },
    { name: "Resume", href: "/ai-resume", icon: <FileText size={18} /> },
  ];

  // Auth items - will be conditionally shown based on login status
  const authItems = [
    { name: "Login", href: "/login", icon: <LogIn size={18} /> },
    { name: "Sign Up", href: "/signup", icon: <UserPlus size={18} /> },
    // Dashboard will be shown when user is logged in
    { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={18} /> },
  ];

  // Set mounted state to avoid hydration errors
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Enhanced scroll behavior
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 30) {
      setIsScrolled(true);
      if (mobileMenuOpen) setMobileMenuOpen(false);
    } else if (latest < previous || latest <= 30) {
      setIsScrolled(false);
    }
  });

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Only render client-side to avoid hydration mismatch
  if (!isMounted) return null;

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isScrolled ? -100 : 0,
          opacity: 1
        }}
        transition={{ 
          type: "spring", 
          damping: 20, 
          stiffness: 300,
          mass: 0.5,
          opacity: { duration: 0.3 }    
        }}
        className="fixed top-7 inset-x-0 z-50 w-full flex justify-center"
      >
        <div className="w-[90%] max-w-7xl">
          {/* Glass background */}
          <motion.div
            className="backdrop-blur-xl bg-white/95 border border-gray-200 rounded-xl shadow-lg"
            whileHover={{ 
              backdropFilter: "blur(20px)",
              backgroundColor: "rgba(255,255,255,0.98)"
            }}
            transition={{ 
              duration: 0.3,
              ease: "easeInOut"
            }}
          >
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* Logo and Company Name */}
                <Link href="/" passHref>
                  <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ 
                      scale: 1.05,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Logo placeholder */}
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">AI</span>
                    </div>
                    <span className="text-xl font-bold text-gray-900">
                      AI Assistant
                    </span>
                  </motion.div>
                </Link>
                
                <div className="flex items-center gap-6">
                  {/* Desktop Navigation - All separate links */}
                  <div className="hidden lg:flex items-center gap-1">
                    {navItems.map((item) => (
                      <Link key={item.href} href={item.href} passHref>
                        <motion.span
                          className={`relative px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 rounded-lg ${
                            pathname === item.href
                              ? "text-blue-600 bg-blue-50"
                              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                          }`}
                          whileHover={{ 
                            y: -2,
                            transition: { type: "spring", stiffness: 400 }
                          }}
                          whileTap={{ 
                            scale: 0.95,
                            transition: { type: "spring", stiffness: 500 }
                          }}
                        >
                          {item.icon}
                          {item.name}
                          {pathname === item.href && (
                            <motion.span
                              layoutId="nav-underline"
                              className="absolute left-0 top-full h-0.5 w-full bg-gradient-to-r from-blue-600 to-purple-600"
                              transition={{ 
                                type: "spring", 
                                bounce: 0.25, 
                                duration: 0.6 
                              }}
                            />
                          )}
                        </motion.span>
                      </Link>
                    ))}
                  </div>

                  <div className="hidden lg:flex items-center gap-2">
                    {/* Auth Links - Show Login/Signup by default */}
                    {authItems.slice(0, 2).map((item) => (
                      <Link key={item.href} href={item.href} passHref>
                        <motion.span
                          className={`px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 rounded-lg ${
                            pathname === item.href
                              ? "text-blue-600 bg-blue-50"
                              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                          }`}
                          whileHover={{ 
                            y: -2,
                            transition: { type: "spring", stiffness: 400 }
                          }}
                          whileTap={{ 
                            scale: 0.95,
                            transition: { type: "spring", stiffness: 500 }
                          }}
                        >
                          {item.icon}
                          {item.name}
                        </motion.span>
                      </Link>
                    ))}
                    
                    {/* Get Started Button */}
                    <Link href="/get-started" passHref>
                      <motion.div
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)",
                          transition: { type: "spring", stiffness: 300 }
                        }}
                        whileTap={{ 
                          scale: 0.95,
                          transition: { type: "spring", stiffness: 500 }
                        }}
                        className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg cursor-pointer shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
                      >
                        Get Started
                      </motion.div>
                    </Link>
                  </div>

                  {/* Mobile Menu Button */}
                  <motion.button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: "rgba(0,0,0,0.05)"
                    }}
                    whileTap={{ 
                      scale: 0.9,
                      rotate: mobileMenuOpen ? 90 : 0
                    }}
                    className="lg:hidden focus:outline-none p-2 rounded-lg transition-all bg-gray-100 text-gray-600"
                    aria-label="Toggle menu"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 15
                    }}
                  >
                    {mobileMenuOpen ? (
                      <X size={24} />
                    ) : (
                      <Menu size={24} />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ 
              duration: 0.3, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="fixed top-24 inset-x-0 z-40 w-full flex justify-center"
            key="mobile-menu"
          >
            <div className="w-[90%] bg-white/95 backdrop-blur-xl border border-gray-200 rounded-xl shadow-lg overflow-hidden">
              <div className="py-4 space-y-1">
                {/* Navigation Items */}
                {navItems.map((item, index) => (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      className={`mx-3 px-4 py-3 text-base font-medium transition-colors flex items-center gap-3 rounded-lg ${
                        pathname === item.href
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 * index,
                        type: "spring",
                        stiffness: 300,
                        damping: 15,
                      }}
                    >
                      {item.icon}
                      {item.name}
                      {pathname === item.href && (
                        <motion.div
                          layoutId="mobile-nav-indicator"
                          className="w-2 h-2 rounded-full ml-auto bg-gradient-to-r from-blue-600 to-purple-600"
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 15,
                          }}
                        />
                      )}
                    </motion.div>
                  </Link>
                ))}
                
                <div className="border-t border-gray-200 pt-4 mt-2">
                  {/* Auth Items */}
                  {authItems.slice(0, 2).map((item, index) => (
                    <Link key={item.href} href={item.href}>
                      <motion.div
                        className={`mx-3 px-4 py-3 text-base font-medium transition-colors flex items-center gap-3 rounded-lg ${
                          pathname === item.href
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.05 * (navItems.length + index),
                          type: "spring",
                          stiffness: 300,
                          damping: 15,
                        }}
                      >
                        {item.icon}
                        {item.name}
                      </motion.div>
                    </Link>
                  ))}
                  
                  {/* Mobile Get Started Button */}
                  <motion.div 
                    className="mx-3 px-4 pt-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: 0.05 * (navItems.length + authItems.length + 1),
                      type: "spring",
                      stiffness: 300,
                      damping: 15
                    }}
                  >
                    <Link href="/get-started" passHref>
                      <motion.div
                        whileHover={{ 
                          scale: 1.02,
                          transition: { type: "spring", stiffness: 300 }
                        }}
                        whileTap={{ 
                          scale: 0.98,
                          transition: { type: "spring", stiffness: 500 }
                        }}
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-base font-medium rounded-lg text-center cursor-pointer shadow-lg shadow-blue-500/20"
                      >
                        Get Started
                      </motion.div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;