import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { mockPosts } from '@/app/utils/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';

export const Events: React.FC = () => {
  const events = mockPosts.filter(post => post.status === 'published' && post.category === 'Event');

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen">
      <section className="container mx-auto px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Mission <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Events</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12">
            Upcoming briefings, operations, and crew activities
          </p>

          {events.length > 0 ? (
            <div className="space-y-6">
              {events.map((event, index) => (
                <motion.div
                  key={event._id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <CardTitle className="text-2xl text-white">{event.title}</CardTitle>
                        <div className="flex items-center gap-2 text-cyan-400">
                          <Calendar className="w-5 h-5" />
                          <span>{formatDate(event.created_at)}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 whitespace-pre-wrap">{event.content}</p>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Duration: TBD</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>Location: Mission HQ</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400 text-xl">No upcoming events at this time.</p>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
};
