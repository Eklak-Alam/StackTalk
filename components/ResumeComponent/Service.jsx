'use client'
import { useState } from 'react'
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
  ChevronRight,
  ClipboardCheck,
  BarChart3,
  Edit3,
  FileCheck,
  Aperture,
  Calendar,
  Lightbulb,
  Rocket
} from 'lucide-react'

export default function AiResumeService() {
  const [activeTab, setActiveTab] = useState('analysis')

  const analysisFeatures = [
    {
      icon: <Search className="w-5 h-5" />,
      title: "Strength assessment",
      description: "Identify the strongest parts of your resume and highlight them effectively."
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Keyword optimization",
      description: "Get the right keywords for ATS systems to ensure your resume gets noticed."
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Gap analysis",
      description: "Find and address experience gaps with our intelligent analysis tools."
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: "Improvement roadmap",
      description: "Step-by-step guidance to enhance your resume based on industry standards."
    }
  ]

  const builderFeatures = [
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "ATS optimization",
      description: "Resumes that pass automated screening systems with a 98% success rate."
    },
    {
      icon: <LayoutTemplate className="w-5 h-5" />,
      title: "Custom templates",
      description: "50+ professional designs for every industry and career level."
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Industry-specific",
      description: "Tailored content and phrasing for your specific field and role."
    },
    {
      icon: <Download className="w-5 h-5" />,
      title: "Multiple export options",
      description: "PDF, Word, plain text, and HTML formats for any application need."
    }
  ]

  const processSteps = [
    {
      step: "1",
      icon: <FileText className="w-8 h-8" />,
      title: "Upload or Create",
      description: "Start with an existing resume or build one from scratch"
    },
    {
      step: "2",
      icon: <BarChart3 className="w-8 h-8" />,
      title: "AI Analysis",
      description: "Our system scans and identifies improvement areas"
    },
    {
      step: "3",
      icon: <Edit3 className="w-8 h-8" />,
      title: "Smart Enhancements",
      description: "Implement tailored suggestions with one click"
    },
    {
      step: "4",
      icon: <FileCheck className="w-8 h-8" />,
      title: "Download & Apply",
      description: "Export your polished resume and start applying"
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-12 pt-24 text-gray-900">
      <div className="max-w-6xl mx-auto w-full">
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
            Build & Optimize Resumes That
            <span className="text-blue-600"> Get You Hired</span>
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            From creation to optimization - our AI-powered tools help you craft the perfect resume 
            that passes ATS systems and impresses hiring managers.
          </motion.p>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white rounded-xl p-1.5 shadow-md flex">
            <button
              onClick={() => setActiveTab('analysis')}
              className={`px-6 py-3 rounded-lg font-medium flex items-center transition-all ${activeTab === 'analysis' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
            >
              <Search className="w-5 h-5 mr-2" />
              Resume Analysis
            </button>
            <button
              onClick={() => setActiveTab('builder')}
              className={`px-6 py-3 rounded-lg font-medium flex items-center transition-all ${activeTab === 'builder' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
            >
              <FileText className="w-5 h-5 mr-2" />
              Resume Builder
            </button>
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="mb-16">
          {activeTab === 'analysis' ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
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
                      className="flex items-start p-4 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <div className="bg-blue-100 p-2 rounded-lg mr-4">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-blue-200/50 gap-2"
                >
                  Analyze Your Resume
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 w-full max-w-md">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-900">Analysis Report Preview</h3>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">ATS Score</span>
                        <span className="text-blue-700 font-bold">87%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '87%'}}></div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Keyword Optimization</span>
                        <span className="text-green-700 font-bold">9/10</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Your resume includes most relevant keywords for "Software Engineer" roles.</p>
                    </div>
                    
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Areas for Improvement</span>
                        <span className="text-amber-700 font-bold">3 found</span>
                      </div>
                      <ul className="text-sm text-gray-600 list-disc pl-5 mt-1 space-y-1">
                        <li>Add quantifiable achievements</li>
                        <li>Include more industry-specific keywords</li>
                        <li>Optimize section ordering</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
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
                      className="flex items-start p-4 rounded-lg hover:bg-green-50 transition-colors"
                    >
                      <div className="bg-green-100 p-2 rounded-lg mr-4">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3.5 px-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-green-200/50 gap-2"
                >
                  Create Your Resume
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 w-full max-w-md">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-900">Template Gallery</h3>
                    <div className="text-blue-600 text-sm font-medium">View all</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-100 aspect-[1/1.2] rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="bg-white p-2 rounded-md mx-auto mb-2">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-sm font-medium">Professional</span>
                      </div>
                    </div>
                    <div className="bg-gray-100 aspect-[1/1.2] rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="bg-white p-2 rounded-md mx-auto mb-2">
                          <Aperture className="w-6 h-6 text-gray-600" />
                        </div>
                        <span className="text-sm font-medium">Modern</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-start">
                      <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                      <p className="text-sm text-blue-700">
                        <span className="font-medium">Pro Tip:</span> Choose a template that matches your industry. Creative fields allow for more design flexibility.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Process Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our simple 4-step process helps you create the perfect resume in minutes, not hours.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-xl">{step.step}</span>
                </div>
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Users Love Our Platform</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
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
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium py-4 px-10 rounded-lg inline-flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-blue-200/50 gap-2"
          >
            <Rocket className="w-5 h-5" />
            Get Started Now
          </motion.button>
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