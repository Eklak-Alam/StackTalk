'use client'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Palette, 
  Download, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  ImageIcon,
  Sliders,
  Highlighter,
  Star
} from 'lucide-react'

export default function AIImageHero() {
  const features = [
    {
      icon: <Highlighter className="w-5 h-5" />,
      title: "Text-to-image",
      description: "Transform your ideas into visuals with simple text descriptions"
    },
    {
      icon: <Sliders className="w-5 h-5" />,
      title: "Style customization",
      description: "Choose from various artistic styles to match your vision"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "High resolution",
      description: "Generate crisp, detailed images suitable for any use case"
    },
    {
      icon: <Download className="w-5 h-5" />,
      title: "Multiple formats",
      description: "Export in JPG, PNG, WebP and more with just one click"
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
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12 pt-32 text-black overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-8"
        >
          <motion.div 
            variants={fadeIn}
            className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Image Generation
          </motion.div>

          <motion.h1 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
          >
            Create 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600"> Stunning Visuals </span>
            With AI Magic
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Transform your imagination into high-quality images with our advanced AI image generator. 
            Simply describe what you want to see, and watch our AI bring it to life in seconds.
          </motion.p>

          {/* Feature List */}
          <motion.div 
            variants={fadeIn}
            className="grid sm:grid-cols-2 gap-4 py-2"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-start bg-white/50 backdrop-blur-sm p-4 rounded-xl"
              >
                <div className="bg-purple-100 p-2 rounded-lg mr-3">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4 pt-6"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-purple-200/50 gap-2"
            >
              Generate Your First Image
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Content - Image Generation Demo */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Main Generated Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="bg-gradient-to-br from-purple-500/10 to-blue-400/10 h-80 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 text-xl mb-2">AI Generated Image</h3>
                <p className="text-gray-600">"A cyberpunk cityscape at night with neon lights and flying cars"</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Example Images */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-3 w-32 z-20"
          >
            <div className="bg-gradient-to-br from-amber-200 to-orange-200 h-20 rounded-lg mb-2"></div>
            <p className="text-xs font-medium text-gray-700">Sunset Landscape</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-3 w-32 z-20"
          >
            <div className="bg-gradient-to-br from-blue-200 to-cyan-200 h-20 rounded-lg mb-2"></div>
            <p className="text-xs font-medium text-gray-700">Futuristic AI</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="absolute top-1/2 -right-10 bg-white rounded-xl shadow-lg p-3 w-32 z-20"
          >
            <div className="bg-gradient-to-br from-green-200 to-emerald-200 h-20 rounded-lg mb-2"></div>
            <p className="text-xs font-medium text-gray-700">Fantasy Creature</p>
          </motion.div>

          {/* Prompt Input Demo */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="bg-white rounded-2xl shadow-xl p-6 mt-8 border border-gray-200"
          >
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Highlighter className="w-5 h-5 mr-2 text-purple-600" />
              Try It Yourself
            </h4>
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <input 
                type="text" 
                placeholder="Describe what you want to see..." 
                className="flex-1 px-4 py-3 focus:outline-none text-sm"
              />
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 hover:from-purple-700 hover:to-blue-700 transition-colors text-sm font-medium">
                Generate
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">Example: "A majestic wolf howling at the moon in a snowy forest"</p>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute -z-10 top-10 -left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -z-10 top-20 -right-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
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