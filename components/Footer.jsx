'use client'
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Code, 
  Image, 
  FileText,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  Heart,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    product: [
      { name: 'AI Chat', href: '#', icon: <MessageSquare className="w-4 h-4" /> },
      { name: 'Code Generation', href: '#', icon: <Code className="w-4 h-4" /> },
      { name: 'Image Creation', href: '#', icon: <Image className="w-4 h-4" /> },
      { name: 'Resume Builder', href: '#', icon: <FileText className="w-4 h-4" /> },
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Press', href: '#' },
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Contact Us', href: '#' },
    ],
    social: [
      { name: 'Facebook', href: '#', icon: <Facebook className="w-5 h-5" /> },
      { name: 'Twitter', href: '#', icon: <Twitter className="w-5 h-5" /> },
      { name: 'Instagram', href: '#', icon: <Instagram className="w-5 h-5" /> },
      { name: 'LinkedIn', href: '#', icon: <Linkedin className="w-5 h-5" /> },
      { name: 'GitHub', href: '#', icon: <Github className="w-5 h-5" /> },
    ]
  };

  return (
    <footer className="bg-gradient-to-b from-blue-50 via-white to-white text-gray-800 relative z-10 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col"
        >
          <div className="flex items-center mb-6">
            <motion.div 
              className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mr-3 shadow-lg"
              whileHover={{ 
                scale: 1.05,
                rotate: 5,
                transition: { duration: 0.3 }
              }}
            >
              <MessageSquare className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              StackTalk AI
            </span>
          </div>
          <p className="text-gray-600 mb-6 max-w-sm leading-relaxed">
            The all-in-one AI platform for developers and creators. Build faster, smarter, and more creatively with StackTalk.
          </p>
          <div className="flex space-x-3">
            {footerLinks.social.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ 
                  y: -4, 
                  scale: 1.1,
                  backgroundColor: "#3b82f6",
                  color: "white"
                }}
                className="p-2.5 rounded-lg bg-white text-blue-600 border border-blue-200 shadow-sm hover:shadow-md transition-all duration-300"
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Product Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-blue-900 flex items-center">
            Product
            <Sparkles className="w-4 h-4 ml-2 text-blue-500" />
          </h3>
          <ul className="space-y-3">
            {footerLinks.product.map((link, index) => (
              <motion.li 
                key={index} 
                whileHover={{ x: 6 }} 
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-center"
              >
                <span className="text-blue-500 mr-2">{link.icon}</span>
                <a href={link.href} className="text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium group flex items-center">
                  {link.name}
                  <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Company Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-blue-900 flex items-center">
            Company
            <Sparkles className="w-4 h-4 ml-2 text-blue-500" />
          </h3>
          <ul className="space-y-3">
            {footerLinks.company.map((link, index) => (
              <motion.li 
                key={index} 
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <a href={link.href} className="text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium group flex items-center">
                  {link.name}
                  <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Information */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold mb-4 text-blue-900 flex items-center">
            Contact Us
            <Sparkles className="w-4 h-4 ml-2 text-blue-500" />
          </h3>
          <ul className="space-y-4 mb-6">
            <motion.li 
              className="flex items-start"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600 pt-1">123 AI Street, Tech City, TC 10101</span>
            </motion.li>
            <motion.li 
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">+1 (555) 123-4567</span>
            </motion.li>
            <motion.li 
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">support@stacktalk.com</span>
            </motion.li>
          </ul>

          {/* Call to action button */}
          <motion.a
            href="#"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 ml-2" />
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-200 py-6 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <motion.p 
            className="text-gray-600 text-sm flex items-center"
            whileHover={{ scale: 1.02 }}
          >
            © {currentYear} StackTalk AI. Made with <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" /> for creators worldwide.
          </motion.p>
          <motion.div 
            className="flex space-x-6 mt-4 md:mt-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.a 
              href="#" 
              whileHover={{ y: -2, color: "#2563eb" }}
              className="text-gray-500 hover:text-blue-600 text-sm transition-all duration-300 font-medium"
            >
              Privacy Policy
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ y: -2, color: "#2563eb" }}
              className="text-gray-500 hover:text-blue-600 text-sm transition-all duration-300 font-medium"
            >
              Terms of Service
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ y: -2, color: "#2563eb" }}
              className="text-gray-500 hover:text-blue-600 text-sm transition-all duration-300 font-medium"
            >
              Cookie Policy
            </motion.a>
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </footer>
  );
}