import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      <section className="container mx-auto px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Quantum Aerospace</span>
          </h1>

          <div className="grid md:grid-cols-2 gap-12 mt-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Founded in 2045, Quantum Aerospace emerged from a revolutionary discovery in quantum mechanics 
                that promised to redefine space travel. Our pioneering work in quantum propulsion technology 
                has opened new possibilities for deep space exploration.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We believe that humanity's future lies among the stars, and we're committed to making 
                interstellar travel a reality within our lifetime.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1634207783795-48c0e8861d95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwc3BhY2UlMjBuZWJ1bGElMjBzdGFyc3xlbnwxfHx8fDE3Njk0OTY3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Deep Space"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-20">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Key Milestones</h2>
            <div className="space-y-6">
              {[
                { year: '2045', title: 'Company Founded', description: 'Quantum Aerospace established with breakthrough quantum propulsion theory' },
                { year: '2047', title: 'First Prototype', description: 'Successfully tested first quantum drive in orbital conditions' },
                { year: '2050', title: 'Mars Mission', description: 'Completed fastest crewed mission to Mars in 39 days' },
                { year: '2052', title: 'Current Mission', description: 'Deep space exploration beyond Jupiter orbit' },
              ].map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-cyan-500/20 text-cyan-300 font-bold text-xl px-4 py-2 rounded-lg">
                      {milestone.year}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{milestone.title}</h3>
                      <p className="text-gray-300">{milestone.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
