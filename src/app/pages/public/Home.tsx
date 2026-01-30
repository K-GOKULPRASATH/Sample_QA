import React from 'react';
import { Link } from 'react-router';
import { Button } from '@/app/components/ui/button';
import { ArrowRight, Orbit, Rocket, Telescope } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            Beyond The <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Horizon</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Pioneering the future of space exploration through quantum propulsion technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/journal">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                View Mission Journal
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
          >
            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
              <Rocket className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Quantum Propulsion</h3>
            <p className="text-gray-300">
              Next-generation propulsion systems enabling faster-than-light theoretical velocities
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
          >
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
              <Orbit className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Deep Space Missions</h3>
            <p className="text-gray-300">
              Exploring the furthest reaches of our solar system and beyond
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
          >
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
              <Telescope className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Scientific Research</h3>
            <p className="text-gray-300">
              Conducting groundbreaking research in astrophysics and cosmology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItMnptMCAwdjJoLTJ2LTJoMnptMCAyaC0yek0zNiAzMnYyLTJ6bTAtMnYyLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">Our Mission</h2>
            <p className="text-xl text-gray-200 text-center max-w-3xl mx-auto leading-relaxed">
              To push the boundaries of human exploration by developing revolutionary propulsion technologies 
              that will enable humanity to become a multi-planetary civilization and unlock the mysteries 
              of the cosmos.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};