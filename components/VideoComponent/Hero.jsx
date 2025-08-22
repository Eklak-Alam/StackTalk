'use client'
import { motion } from 'framer-motion'
import { 
  Video, 
  Play, 
  Clock,
  Film,
  Edit3,
  Mic,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Zap,
  ChevronRight
} from 'lucide-react'

export default function AiVideoCreationHero() {
  const features = [
    {
      icon: <Film className="w-6 h-6" />,
      title: "Script-to-video conversion",
      description: "Transform your scripts into engaging videos automatically"
    },
    {
      icon: <Edit3 className="w-6 h-6" />,
      title: "Multiple visual styles",
      description: "Choose from various aesthetics to match your brand"
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Professional voiceovers",
      description: "Natural-sounding AI voices or record your own"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Fast editing tools",
      description: "Intuitive editing interface for quick refinements"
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12 pt-24 text-gray-900">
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
            AI-Powered Video Creation
          </motion.div>

          <motion.h1 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
          >
            Transform Scripts Into
            <span className="text-blue-600"> Engaging Videos </span>
            Automatically
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Our AI-powered platform converts your scripts into professional videos with 
            automatic scene creation, editing, and voiceovers. Save time while creating 
            stunning content that captivates your audience.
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
              Create Your First Video
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-gray-300 hover:border-blue-300 hover:bg-blue-50 text-gray-800 font-medium py-3.5 px-8 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              Watch Demo
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Content - Video Creation Interface */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-md mx-auto">
            {/* Preview Header */}
            <div className="bg-gray-800 p-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-white text-sm">Video Preview</div>
              <div className="w-6"></div>
            </div>
            
            {/* Video Preview */}
            <div className="aspect-video bg-gradient-to-br from-purple-500 to-blue-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center p-6">
                  <h3 className="text-xl font-bold mb-2">Your Brand Story</h3>
                  <p className="opacity-90">Engaging visuals created from your script</p>
                </div>
              </div>
              
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-8 h-8 text-white fill-current" />
                </div>
              </div>
            </div>
            
            {/* Editing Controls */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-900">Editing Tools</h3>
                <span className="text-sm text-blue-600">Auto-generated</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <Video className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm">Scenes: 5</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm">Duration: 0:45</span>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Style: Professional</span>
                  <button className="text-blue-600 text-sm font-medium flex items-center">
                    Change <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-3/4"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -z-10 top-6 -left-6 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -z-10 top-16 -right-6 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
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