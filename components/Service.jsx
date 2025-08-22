'use client'
import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Image, 
  FileText, 
  Video,
  UserCheck,
  ArrowRight,
  Crown,
  CheckCircle,
} from 'lucide-react'

export default function PremiumServices() {
  const services = [
    {
      icon: <MessageSquare className="w-7 h-7" />,
      title: "AI Chat & Mentorship",
      description: "Intelligent conversations with advanced AI that provides real-time guidance and learning support.",
      features: ["Real-time responses", "Contextual understanding", "Learning path guidance", "24/7 availability"],
      color: "blue",
      premium: true
    },
    {
      icon: <Image className="w-7 h-7" />,
      title: "AI Image Generation",
      description: "Create stunning, high-quality visuals from text descriptions with various artistic styles.",
      features: ["Text-to-image", "Style customization", "High resolution", "Multiple formats"],
      color: "purple",
    },
    {
      icon: <Video className="w-7 h-7" />,
      title: "Video Creation",
      description: "Generate engaging video content from scripts with automatic scene creation and editing.",
      features: ["Script-to-video", "Multiple styles", "Voiceovers", "Editing tools"],
      color: "rose",
    },
    {
      icon: <FileText className="w-7 h-7" />,
      title: "Resume Builder",
      description: "Create professional, ATS-friendly resumes tailored to specific job descriptions.",
      features: ["ATS optimization", "Custom templates", "Industry-specific", "Export options"],
      color: "amber",
    },
    {
      icon: <UserCheck className="w-7 h-7" />,
      title: "Resume Analysis",
      description: "Get detailed feedback on your resume with AI-powered analysis and improvement suggestions.",
      features: ["Strength assessment", "Keyword optimization", "Gap analysis", "Improvement roadmap"],
      color: "indigo",
    }
  ]

  const colorMap = {
    blue: { gradient: "from-blue-500 to-blue-600", bg: "bg-blue-50", text: "text-blue-700" },
    emerald: { gradient: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", text: "text-emerald-700" },
    purple: { gradient: "from-purple-500 to-purple-600", bg: "bg-purple-50", text: "text-purple-700" },
    rose: { gradient: "from-rose-500 to-rose-600", bg: "bg-rose-50", text: "text-rose-700" },
    amber: { gradient: "from-amber-500 to-amber-600", bg: "bg-amber-50", text: "text-amber-700" },
    indigo: { gradient: "from-indigo-500 to-indigo-600", bg: "bg-indigo-50", text: "text-indigo-700" }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { 
      y: 30, 
      opacity: 0,
      scale: 0.95
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 300
      }
    }
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Premium Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center px-5 py-3 rounded-full bg-blue-100/80 backdrop-blur-sm text-blue-700 font-medium mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Crown className="w-5 h-5 mr-2 fill-current" />
            StackTalk Services
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Elite AI Experience
            </span>
            <br />
            For Modern Creators
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Access cutting-edge AI tools designed to elevate your productivity and creativity to unprecedented levels.
          </p>
        </motion.div>

        {/* Premium Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {services.map((service, index) => {
            const colors = colorMap[service.color]
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  transition: { 
                    type: "spring", 
                    stiffness: 300,
                    damping: 15 
                  }
                }}
                className="relative group"
              >
                <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-blue-100 overflow-hidden h-full flex flex-col">
                  {/* Card Header with Gradient */}
                  <div className={`p-6 bg-gradient-to-r ${colors.gradient} text-white relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                          {service.icon}
                        </div>
                        <motion.div
                          whileHover={{ x: 5, rotate: 45 }}
                          transition={{ type: "spring", stiffness: 400 }}
                          className="opacity-80 group-hover:opacity-100 transition-opacity"
                        >
                          <ArrowRight className="w-6 h-6" />
                        </motion.div>
                      </div>
                      <h3 className="text-xl font-bold">{service.title}</h3>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-gray-600 mb-6 flex-1">{service.description}</p>
                    
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div 
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: featureIndex * 0.1 + index * 0.05 }}
                          className="flex items-start"
                        >
                          <div className="flex-shrink-0">
                            <CheckCircle className={`w-4 h-4 mt-0.5 ${colors.text}`} />
                          </div>
                          <p className="ml-3 text-sm text-gray-700">{feature}</p>
                        </motion.div>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.3)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-3.5 px-6 rounded-xl bg-gradient-to-r ${colors.gradient} text-white font-semibold flex items-center justify-center group-hover:shadow-lg transition-all`}
                    >
                      Explore Feature
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </div>
  )
}