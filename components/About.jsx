'use client'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Zap, 
  Sparkles, 
  Users, 
  ArrowRight,
  Target,
  Lightbulb,
  Rocket,
  Shield,
  Globe,
  Heart
} from 'lucide-react'

export default function AboutSection() {
  const values = [
    {
      icon: <Lightbulb className="w-7 h-7" />,
      title: "Innovation",
      description: "We constantly push the boundaries of what AI can achieve, bringing you cutting-edge technology that transforms how you work and create."
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: "Accessibility",
      description: "Making advanced AI tools available to everyone, regardless of technical background or experience level."
    },
    {
      icon: <Heart className="w-7 h-7" />,
      title: "User-Centric",
      description: "Everything we build is designed with your needs in mind, ensuring intuitive experiences and meaningful results."
    }
  ]

  const missionStats = [
    { value: "10M+", label: "Tasks Completed" },
    { value: "50+", label: "AI Models" },
    { value: "99.9%", label: "Accuracy Rate" },
    { value: "24/7", label: "Available" }
  ]

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  return (
    <div className="min-h-screen bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-20">
        {/* Hero Section */}
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.div 
            variants={fadeIn}
            className="inline-flex items-center px-5 py-3 rounded-full bg-blue-100 text-blue-700 font-medium mb-8"
          >
            <Zap className="w-5 h-5 mr-2" />
            About StackTalk AI
          </motion.div>

          <motion.h1 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Revolutionizing How You <span className="text-blue-600">Create</span> 
            <br />& <span className="text-blue-600">Communicate</span>
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed"
          >
            StackTalk AI is more than just another artificial intelligence platform—it's your intelligent partner 
            designed to understand, create, and innovate alongside you. We're building the future of human-AI 
            collaboration, one conversation at a time.
          </motion.p>
        </motion.div>

        {/* Our Story */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Our Story
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Born from a Vision to <span className="text-blue-600">Democratize AI</span>
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2023, StackTalk AI emerged from a simple observation: while AI technology was advancing 
                rapidly, it remained inaccessible to most people. We set out to change that.
              </p>
              <p>
                Our team of AI researchers, engineers, and designers came together with a shared mission: to create 
                an AI assistant that feels less like a tool and more like a competent partner. Something that 
                understands context, learns your preferences, and grows with you.
              </p>
              <p>
                Today, we're proud to serve thousands of users worldwide, helping them accomplish everything from 
                writing code to creating stunning visual content and building professional careers.
              </p>
            </div>
          </div>
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 h-full flex items-center justify-center"
          >
            <div className="text-center">
              <Brain className="w-20 h-20 text-blue-600 mx-auto mb-6" />
              <p className="text-lg text-gray-700 italic">
                "AI should amplify human potential, not replace it. We're building partners for creativity, 
                not just tools for productivity."
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Mission Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {missionStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-blue-50 p-6 rounded-2xl text-center"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Our Approach */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              How We're <span className="text-blue-600">Different</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              While others focus on building AI that replaces human effort, we're creating AI that enhances 
              human capability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="text-blue-600">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 h-full flex items-center justify-center"
          >
            <div className="text-center">
              <Rocket className="w-20 h-20 text-blue-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Powered by Cutting-Edge Technology</h3>
              <p className="text-gray-600">
                Our AI models combine the latest advancements in machine learning with thoughtful design 
                to create experiences that feel magical yet completely natural.
              </p>
            </div>
          </motion.div>
          
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium mb-6">
              <Shield className="w-4 h-4 mr-2" />
              Our Technology
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Built on a Foundation of <span className="text-blue-600">Excellence</span>
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                We leverage state-of-the-art language models, computer vision systems, and generative AI 
                technologies—all carefully fine-tuned for specific use cases rather than being generic solutions.
              </p>
              <p>
                Our infrastructure ensures enterprise-grade security, reliability, and performance while 
                maintaining the simplicity and accessibility that our users love.
              </p>
              <p>
                Every interaction helps improve our systems, creating a virtuous cycle of learning and 
                improvement that benefits our entire community.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Global Impact */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center bg-blue-50 rounded-2xl p-12"
        >
          <Globe className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Making a <span className="text-blue-600">Global Impact</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            From students in Bangalore to developers in San Francisco, entrepreneurs in Lagos to designers 
            in Tokyo—StackTalk AI is helping creative minds around the world bring their ideas to life.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 mx-auto"
          >
            Join Our Community
            <Users className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}