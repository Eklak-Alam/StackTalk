'use client'
import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Zap, 
  Clock,
  Brain,
  GraduationCap,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Bot,
  ChevronRight
} from 'lucide-react'

export default function AIChatHero() {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Real-time responses",
      description: "Instant answers to your questions without delays"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Contextual understanding",
      description: "Remembers conversation history for relevant responses"
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Learning path guidance",
      description: "Personalized recommendations to expand your knowledge"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "24/7 availability",
      description: "Always available whenever you need assistance"
    }
  ]

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12 pt-24 text-gray-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-8 pt-20"
        >
          <motion.div 
            variants={fadeIn}
            className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Chat Experience
          </motion.div>

          <motion.h1 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
          >
            Intelligent AI Chat
            <span className="text-blue-600"> That Understands </span>
            Your Needs
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Experience the next generation of AI conversation. Our advanced chatbot provides 
            intelligent, contextual responses to solve your problems, answer questions, and 
            guide your learning journey—all in real-time.
          </motion.p>

          {/* Feature List */}
          <motion.div 
            variants={fadeIn}
            className="space-y-4"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-start"
              >
                <CheckCircle className="w-6 h-6 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-blue-200/50 gap-2"
            >
              Start Chatting Now
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-gray-300 hover:border-blue-300 hover:bg-blue-50 text-gray-800 font-medium py-3.5 px-8 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Bot className="w-5 h-5" />
              See How It Works
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Content - Chat Illustration */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 max-w-md mx-auto">
            {/* Chat Header */}
            <div className="flex items-center pb-4 border-b border-gray-100">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Bot className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                <p className="text-sm text-green-500 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                  Online now
                </p>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="py-6 space-y-4">
              {/* AI Message */}
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-blue-600" />
                </div>
                <div className="ml-3 bg-blue-50 rounded-lg rounded-tl-none px-4 py-3">
                  <p className="text-gray-800">Hello! How can I help you today?</p>
                </div>
              </div>

              {/* User Message */}
              <div className="flex items-start justify-end">
                <div className="bg-blue-100 rounded-lg rounded-tr-none px-4 py-3 max-w-xs">
                  <p className="text-gray-800">Can you explain how machine learning works?</p>
                </div>
              </div>

              {/* AI Response */}
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-blue-600" />
                </div>
                <div className="ml-3 bg-blue-50 rounded-lg rounded-tl-none px-4 py-3">
                  <p className="text-gray-800">Machine learning is a method of data analysis that automates analytical model building. It's a branch of artificial intelligence based on the idea that systems can learn from data, identify patterns, and make decisions...</p>
                  <button className="mt-2 text-blue-600 text-sm font-medium flex items-center">
                    Continue reading <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <input 
                type="text" 
                placeholder="Type your message here..." 
                className="flex-1 px-4 py-3 focus:outline-none"
              />
              <button className="bg-blue-600 text-white px-4 py-3 hover:bg-blue-700 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -z-10 top-6 -left-6 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -z-10 top-16 -right-6 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -z-10 -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </motion.div>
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
    </div>
  )
}