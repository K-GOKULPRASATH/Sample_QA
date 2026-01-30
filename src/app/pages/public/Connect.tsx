import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Link } from 'react-router';

export const Connect: React.FC = () => {
  return (
    <div className="min-h-screen">
      <section className="container mx-auto px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Connect With <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12">
            Get in touch with Quantum Aerospace mission control
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all">
              <CardHeader>
                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Email</CardTitle>
                <CardDescription className="text-gray-400">
                  Send us a message anytime
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="mailto:contact@quantumaero.space" 
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  contact@quantumaero.space
                </a>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-blue-400" />
                </div>
                <CardTitle className="text-white">Mission Control</CardTitle>
                <CardDescription className="text-gray-400">
                  Direct line to operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a 
                  href="tel:+1-555-QUANTUM" 
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  +1 (555) QUANTUM
                </a>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-purple-400" />
                </div>
                <CardTitle className="text-white">Crew Portal</CardTitle>
                <CardDescription className="text-gray-400">
                  Access mission control dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/admin">
                  <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    Enter Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border-white/10">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Join Our Mission</CardTitle>
              <CardDescription className="text-gray-300 text-lg">
                Interested in becoming part of the Quantum Aerospace team? We're always looking for talented 
                individuals who share our passion for space exploration.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg" className="bg-white/10 hover:bg-white/20 text-white border border-white/20">
                View Career Opportunities
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  );
};