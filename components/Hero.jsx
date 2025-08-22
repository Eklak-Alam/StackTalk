'use client'
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Code, 
  ImageIcon, 
  FileText, 
  ChevronRight,
  Zap,
  ArrowRight,
  CheckCircle,
  Sparkles
} from 'lucide-react';

export default function HeroSection() {
  const features = [
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "AI Chat",
      description: "Intelligent conversations powered by advanced AI"
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Code Generation",
      description: "Generate code in multiple programming languages"
    },
    {
      icon: <ImageIcon className="w-5 h-5" />,
      title: "Image Creation",
      description: "Create stunning visuals from text descriptions"
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Resume Builder",
      description: "Craft professional resumes with AI assistance"
    }
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-12 pt-32">
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-10"
        >
          {/* Badge */}
          <motion.div 
            variants={fadeIn}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4"
          >
            <Zap className="w-4 h-4 mr-2" />
            Next Generation AI Platform
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
          >
            Your Intelligent <span className="text-blue-600">AI Assistant</span> <br />For Everything
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            From code generation to resume building, our AI assistant helps you accomplish more with less effort. Experience the future of productivity.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-blue-200/50 gap-2"
            >
              Get Started Free
              <ChevronRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-gray-300 hover:border-blue-300 hover:bg-blue-50 text-gray-800 font-medium py-3.5 px-8 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2"
            >
              View Live Demo
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}