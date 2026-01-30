import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Tag } from 'lucide-react';
import { mockPosts } from '@/app/utils/mockData';
import { Badge } from '@/app/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

export const Journal: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const publishedPosts = mockPosts.filter(post => post.status === 'published');
  
  const filteredPosts = selectedCategory === 'all' 
    ? publishedPosts 
    : publishedPosts.filter(post => post.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Journal': return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
      case 'Event': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'News': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen">
      <section className="container mx-auto px-4 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Mission <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Journal</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Follow our journey through space exploration and discovery
          </p>

          {/* Category Filter */}
          <Tabs defaultValue="all" className="mb-12">
            <TabsList className="bg-white/10 border border-white/20">
              <TabsTrigger 
                value="all" 
                onClick={() => setSelectedCategory('all')}
                className="data-[state=active]:bg-cyan-500/30"
              >
                All Posts
              </TabsTrigger>
              <TabsTrigger 
                value="Journal" 
                onClick={() => setSelectedCategory('Journal')}
                className="data-[state=active]:bg-cyan-500/30"
              >
                Journal
              </TabsTrigger>
              <TabsTrigger 
                value="Event" 
                onClick={() => setSelectedCategory('Event')}
                className="data-[state=active]:bg-cyan-500/30"
              >
                Events
              </TabsTrigger>
              <TabsTrigger 
                value="News" 
                onClick={() => setSelectedCategory('News')}
                className="data-[state=active]:bg-cyan-500/30"
              >
                News
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post._id.toString()}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all h-full">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getCategoryColor(post.category)}>
                        <Tag className="w-3 h-3 mr-1" />
                        {post.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-xl mb-2">{post.title}</CardTitle>
                    <CardDescription className="text-gray-400 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {formatDate(post.created_at)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 line-clamp-3">
                      {post.content.split('\n')[0]}
                    </p>
                    <button className="mt-4 text-cyan-400 hover:text-cyan-300 transition-colors">
                      Read more →
                    </button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-xl">No posts found in this category yet.</p>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
};
