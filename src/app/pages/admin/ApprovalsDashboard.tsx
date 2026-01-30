import React, { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { mockPosts, Post } from '@/app/utils/mockData';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Textarea } from '@/app/components/ui/textarea';
import { CheckCircle, XCircle, Eye, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export const ApprovalsDashboard: React.FC = () => {
  const { hasRole } = useAuth();
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  // Filter posts that are pending approval
  const pendingPosts = mockPosts.filter(post => post.status === 'pending');

  const handleApprove = async (postId: string) => {
    try {
      // In production, call the Atlas Function: promotePost(postId)
      toast.success('Post approved and published successfully!');
      console.log('Approved post:', postId);
    } catch (error) {
      toast.error('Failed to approve post');
      console.error(error);
    }
  };

  const handleReject = async () => {
    if (!selectedPost || !rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    try {
      // In production, call the Atlas Function: rejectPost(postId, reason)
      toast.success('Post rejected');
      console.log('Rejected post:', selectedPost._id, 'Reason:', rejectionReason);
      setIsRejectModalOpen(false);
      setRejectionReason('');
      setSelectedPost(null);
    } catch (error) {
      toast.error('Failed to reject post');
      console.error(error);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Journal': return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
      case 'Event': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'News': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  if (!hasRole('super_admin')) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="bg-red-500/10 border-red-500/50">
          <CardHeader>
            <CardTitle className="text-white">Access Denied</CardTitle>
            <CardDescription className="text-gray-300">
              Only super administrators can access the approvals dashboard.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Content Approvals</h1>
        <p className="text-gray-400">Review and approve posts submitted by crew members</p>
      </div>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white">Pending Approvals</CardTitle>
            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
              {pendingPosts.length} Pending
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {pendingPosts.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">All posts have been reviewed!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700 hover:bg-slate-700/50">
                    <TableHead className="text-gray-300">Title</TableHead>
                    <TableHead className="text-gray-300">Category</TableHead>
                    <TableHead className="text-gray-300">Submitted</TableHead>
                    <TableHead className="text-gray-300 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingPosts.map((post) => (
                    <TableRow key={post._id.toString()} className="border-slate-700 hover:bg-slate-700/50">
                      <TableCell className="font-medium text-white">{post.title}</TableCell>
                      <TableCell>
                        <Badge className={getCategoryColor(post.category)}>
                          {post.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.created_at)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-cyan-400 hover:text-cyan-300 hover:bg-slate-700"
                            onClick={() => {
                              setSelectedPost(post);
                              setIsViewModalOpen(true);
                            }}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            className="bg-green-500 hover:bg-green-600 text-white"
                            onClick={() => handleApprove(post._id.toString())}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              setSelectedPost(post);
                              setIsRejectModalOpen(true);
                            }}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Post Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">{selectedPost?.title}</DialogTitle>
            <DialogDescription className="text-gray-400">
              <div className="flex items-center gap-4 mt-2">
                <Badge className={getCategoryColor(selectedPost?.category || '')}>
                  {selectedPost?.category}
                </Badge>
                <span className="text-sm">
                  Submitted: {selectedPost && formatDate(selectedPost.created_at)}
                </span>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 whitespace-pre-wrap">{selectedPost?.content}</p>
          </div>
          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-700"
              onClick={() => setIsViewModalOpen(false)}
            >
              Close
            </Button>
            <Button
              className="bg-green-500 hover:bg-green-600 text-white"
              onClick={() => {
                if (selectedPost) {
                  handleApprove(selectedPost._id.toString());
                  setIsViewModalOpen(false);
                }
              }}
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Post Modal */}
      <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
        <DialogContent className="bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">Reject Post</DialogTitle>
            <DialogDescription className="text-gray-400">
              Please provide a reason for rejecting "{selectedPost?.title}"
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="Explain why this post cannot be published..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="bg-slate-900 border-slate-700 text-white min-h-[120px]"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-700"
              onClick={() => {
                setIsRejectModalOpen(false);
                setRejectionReason('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={!rejectionReason.trim()}
            >
              <XCircle className="w-4 h-4 mr-1" />
              Reject Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
