import React, { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { mockPosts, generateSlug, Post } from '@/app/utils/mockData';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Badge } from '@/app/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Plus, Save, Send, Trash2, FileText, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export const CrewWorkspace: React.FC = () => {
  const { userData, hasRole } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'Journal' | 'Event' | 'News'>('Journal');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter posts by author (in production, filter by userData._id)
  const myPosts = mockPosts.filter(post => post.status !== 'published');

  const handleSaveDraft = async () => {
    if (!title.trim() || !content.trim()) {
      toast.error('Please provide a title and content');
      return;
    }

    try {
      setIsSubmitting(true);
      // In production, insert to MongoDB
      const newPost = {
        title,
        slug: generateSlug(title),
        content,
        category,
        status: 'draft' as const,
        author_id: userData?._id,
        created_at: new Date(),
      };
      
      toast.success('Draft saved successfully!');
      console.log('Saved draft:', newPost);
      
      // Clear form
      setTitle('');
      setContent('');
      setCategory('Journal');
    } catch (error) {
      toast.error('Failed to save draft');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitForApproval = async () => {
    if (!title.trim() || !content.trim()) {
      toast.error('Please provide a title and content');
      return;
    }

    try {
      setIsSubmitting(true);
      // In production, insert to MongoDB with status 'pending'
      const newPost = {
        title,
        slug: generateSlug(title),
        content,
        category,
        status: 'pending' as const,
        author_id: userData?._id,
        created_at: new Date(),
      };
      
      toast.success('Post submitted for approval!');
      console.log('Submitted for approval:', newPost);
      
      // Clear form
      setTitle('');
      setContent('');
      setCategory('Journal');
    } catch (error) {
      toast.error('Failed to submit post');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      // In production, delete from MongoDB
      toast.success('Post deleted');
      console.log('Deleted post:', postId);
    } catch (error) {
      toast.error('Failed to delete post');
      console.error(error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'published': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (!hasRole(['crew', 'super_admin'])) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="bg-red-500/10 border-red-500/50">
          <CardHeader>
            <CardTitle className="text-white">Access Denied</CardTitle>
            <CardDescription className="text-gray-300">
              You need crew member access to view this page.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Crew Workspace</h1>
        <p className="text-gray-400">Create and manage your mission reports</p>
      </div>

      <Tabs defaultValue="create" className="space-y-6">
        <TabsList className="bg-slate-800 border border-slate-700">
          <TabsTrigger value="create">Create Post</TabsTrigger>
          <TabsTrigger value="drafts">My Drafts ({myPosts.filter(p => p.status === 'draft').length})</TabsTrigger>
          <TabsTrigger value="pending">Pending Review ({myPosts.filter(p => p.status === 'pending').length})</TabsTrigger>
        </TabsList>

        <TabsContent value="create">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Plus className="w-5 h-5" />
                New Post
              </CardTitle>
              <CardDescription className="text-gray-400">
                Create a new mission report, journal entry, or event announcement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-white">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter post title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-slate-900 border-slate-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-white">Category</Label>
                <Select value={category} onValueChange={(value) => setCategory(value as any)}>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700">
                    <SelectItem value="Journal">Journal</SelectItem>
                    <SelectItem value="Event">Event</SelectItem>
                    <SelectItem value="News">News</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content" className="text-white">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your content here... Supports markdown formatting."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="bg-slate-900 border-slate-700 text-white min-h-[300px]"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleSaveDraft}
                  disabled={isSubmitting}
                  variant="outline"
                  className="border-slate-600 text-white hover:bg-slate-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save as Draft
                </Button>
                <Button
                  onClick={handleSubmitForApproval}
                  disabled={isSubmitting}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit for Approval
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drafts">
          <div className="grid md:grid-cols-2 gap-4">
            {myPosts.filter(p => p.status === 'draft').map((post) => (
              <Card key={post._id.toString()} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-white text-lg">{post.title}</CardTitle>
                      <CardDescription className="text-gray-400 mt-1">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {formatDate(post.created_at)}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(post.status)}>
                      {post.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 line-clamp-2 mb-4">
                    {post.content.split('\n')[0]}
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="border-slate-600 text-white hover:bg-slate-700">
                      <FileText className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeletePost(post._id.toString())}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {myPosts.filter(p => p.status === 'draft').length === 0 && (
              <div className="col-span-2 text-center py-12">
                <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No drafts yet</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="pending">
          <div className="grid md:grid-cols-2 gap-4">
            {myPosts.filter(p => p.status === 'pending').map((post) => (
              <Card key={post._id.toString()} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-white text-lg">{post.title}</CardTitle>
                      <CardDescription className="text-gray-400 mt-1">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {formatDate(post.created_at)}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(post.status)}>
                      {post.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 line-clamp-2 mb-4">
                    {post.content.split('\n')[0]}
                  </p>
                  <Button size="sm" variant="outline" className="border-slate-600 text-white hover:bg-slate-700">
                    <FileText className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </CardContent>
              </Card>
            ))}
            {myPosts.filter(p => p.status === 'pending').length === 0 && (
              <div className="col-span-2 text-center py-12">
                <Send className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No posts pending review</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
