'use client'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Search, 
  Zap,
  CheckCircle,
  ArrowRight,
  Sparkles,
  LayoutTemplate,
  Target,
  Download,
  Star,
  TrendingUp,
  ShieldCheck,
  Bot,
  ChevronRight
} from 'lucide-react'

export default function AiResumeHero() {
  const analysisFeatures = [
    {
      icon: <Search className="w-5 h-5" />,
      title: "Strength assessment",
      description: "Identify the strongest parts of your resume"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Keyword optimization",
      description: "Get the right keywords for ATS systems"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Gap analysis",
      description: "Find and address experience gaps"
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: "Improvement roadmap",
      description: "Step-by-step guidance to enhance your resume"
    }
  ]

  const builderFeatures = [
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "ATS optimization",
      description: "Resumes that pass automated screening systems"
    },
    {
      icon: <LayoutTemplate className="w-5 h-5" />,
      title: "Custom templates",
      description: "Professional designs for every industry"
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Industry-specific",
      description: "Tailored content for your field"
    },
    {
      icon: <Download className="w-5 h-5" />,
      title: "Export options",
      description: "PDF, Word, and plain text formats"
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
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div 
            variants={fadeIn}
            className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Resume Excellence
          </motion.div>

          <motion.h1 
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
          >
            Perfect Your Resume with
            <span className="text-blue-600"> AI-Powered Tools</span>
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Get detailed feedback on your existing resume or create a new one from scratch. 
            Our AI tools help you land more interviews with tailored, ATS-optimized resumes.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Resume Analysis Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 h-full"
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <h2 className="text-2xl font-bold text-gray-900">Resume Analysis</h2>
                <p className="text-gray-600">Get detailed feedback on your existing resume</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {analysisFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 5 }}
                  className="flex items-start"
                >
                  <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    <span className="font-medium">AI Insight:</span> Resumes with optimized keywords get 70% more views
                  </p>
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-blue-200/50 gap-2"
            >
              Analyze Your Resume
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Resume Builder Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 h-full"
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <h2 className="text-2xl font-bold text-gray-900">Resume Builder</h2>
                <p className="text-gray-600">Create professional, ATS-friendly resumes</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {builderFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 5 }}
                  className="flex items-start"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Zap className="w-5 h-5 text-green-600" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">
                    <span className="font-medium">Pro Tip:</span> Customize your resume for each job application to increase success rate
                  </p>
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-green-200/50 gap-2"
            >
              Create Your Resume
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-blue-600">87%</div>
            <div className="text-gray-600">Interview rate increase</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-blue-600">50+</div>
            <div className="text-gray-600">Professional templates</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-blue-600">4.9/5</div>
            <div className="text-gray-600">User satisfaction</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <div className="text-gray-600">ATS success rate</div>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute -z-10 top-40 -left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -z-10 top-80 -right-20 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -z-10 bottom-40 left-40 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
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