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
  ChevronRight,
  Users,
  Target,
  Lightbulb,
  Shield,
  Rocket,
  Star,
  Play,
  Code,
  FileText,
  Image,
  Calculator,
  Globe,
  Headphones
} from 'lucide-react'

export default function AIChatServices() {
  const howItWorksSteps = [
    {
      step: "01",
      title: "Ask Anything",
      description: "Simply type your question or describe what you need help with. Our AI understands natural language and context.",
      icon: <MessageSquare className="w-8 h-8" />,
      color: "blue"
    },
    {
      step: "02", 
      title: "AI Analyzes",
      description: "Our advanced AI processes your request using machine learning and contextual understanding to provide accurate responses.",
      icon: <Brain className="w-8 h-8" />,
      color: "purple"
    },
    {
      step: "03",
      title: "Get Smart Answers",
      description: "Receive detailed, helpful responses with explanations, examples, and follow-up suggestions tailored to your needs.",
      icon: <Lightbulb className="w-8 h-8" />,
      color: "emerald"
    },
    {
      step: "04",
      title: "Learn & Grow",
      description: "Build on each conversation with personalized learning paths and recommendations to expand your knowledge.",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "orange"
    }
  ]

  const services = [
    {
      icon: <Code className="w-7 h-7" />,
      title: "Code Assistance",
      description: "Get help with programming, debugging, code reviews, and learning new languages.",
      features: ["Multi-language support", "Bug fixing", "Code optimization", "Best practices"]
    },
    {
      icon: <FileText className="w-7 h-7" />,
      title: "Writing & Content",
      description: "Improve your writing, create content, and get help with documents and essays.",
      features: ["Grammar checking", "Content creation", "Editing assistance", "Style improvement"]
    },
    {
      icon: <Calculator className="w-7 h-7" />,
      title: "Math & Analysis",
      description: "Solve complex problems, get step-by-step explanations, and understand concepts.",
      features: ["Problem solving", "Step-by-step guides", "Concept explanation", "Data analysis"]
    },
    {
      icon: <Lightbulb className="w-7 h-7" />,
      title: "Creative Ideas",
      description: "Brainstorm ideas, get creative inspiration, and explore new possibilities.",
      features: ["Brainstorming", "Creative solutions", "Idea generation", "Innovation support"]
    },
    {
      icon: <Globe className="w-7 h-7" />,
      title: "Research & Facts",
      description: "Get reliable information, research assistance, and fact-checking support.",
      features: ["Information lookup", "Research help", "Fact verification", "Source guidance"]
    },
    {
      icon: <GraduationCap className="w-7 h-7" />,
      title: "Learning Support",
      description: "Personalized tutoring, concept explanations, and educational guidance.",
      features: ["Personalized tutoring", "Concept breakdown", "Study plans", "Progress tracking"]
    }
  ]

  const stats = [
    { value: "1M+", label: "Conversations", icon: <MessageSquare className="w-5 h-5" /> },
    { value: "50K+", label: "Happy Users", icon: <Users className="w-5 h-5" /> },
    { value: "99.9%", label: "Accuracy Rate", icon: <Target className="w-5 h-5" /> },
    { value: "24/7", label: "Available", icon: <Clock className="w-5 h-5" /> }
  ]

  const colorMap = {
    blue: { bg: "from-blue-500 to-blue-600", light: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
    purple: { bg: "from-purple-500 to-purple-600", light: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
    emerald: { bg: "from-emerald-500 to-emerald-600", light: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200" },
    orange: { bg: "from-orange-500 to-orange-600", light: "bg-orange-50", text: "text-orange-600", border: "border-orange-200" }
  }

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.div
            variants={fadeIn}
            className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-semibold mb-6"
          >
            <Sparkles className="w-5 h-5 mr-2 text-purple-500" />
            How Our AI Chat Works
          </motion.div>
          
          <motion.h2 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            From Question to
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Smart Answer</span>
          </motion.h2>
          
          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Experience intelligent conversations that understand context, provide detailed explanations, 
            and help you learn and grow with every interaction.
          </motion.p>
        </motion.div>

        {/* How It Works Process */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorksSteps.map((step, index) => {
              const colors = colorMap[step.color]
              return (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  whileHover={{ y: -8 }}
                  className="relative text-center group"
                >
                  {/* Connection Line */}
                  {index < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 -right-4 w-8 h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 z-0" />
                  )}
                  
                  <div className="relative z-10 bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:border-blue-200 h-full">
                    {/* Step Number */}
                    <div className="text-sm font-bold text-gray-400 mb-4">{step.step}</div>
                    
                    {/* Icon */}
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${colors.bg} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      {step.icon}
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeIn}
                  whileHover={{ scale: 1.05 }}
                  className="group"
                >
                  <div className="text-blue-600 mb-3 flex justify-center group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-20"
        >
          <motion.div variants={fadeIn} className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our AI Can Help You With
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From coding to creative writing, our AI assistant is equipped to handle a wide range of tasks and questions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                whileHover={{ y: -4 }}
                className="group"
              >
                <div className="bg-white border border-gray-100 rounded-2xl p-8 h-full hover:shadow-xl hover:border-blue-200 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.15)_1px,_transparent_0)] bg-[size:24px_24px]" />
            </div>
            
            <div className="relative z-10">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
              >
                <Bot className="w-8 h-8" />
              </motion.div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Chatting?
              </h3>
              
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Join thousands of users who are already experiencing the power of intelligent AI conversations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition-all"
                >
                  <MessageSquare className="w-5 h-5" />
                  Start Free Conversation
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white/50 text-white font-semibold py-4 px-8 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all flex items-center gap-3"
                >
                  <Play className="w-5 h-5" />
                  Watch Demo
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}