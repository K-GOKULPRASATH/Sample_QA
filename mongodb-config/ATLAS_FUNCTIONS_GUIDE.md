# MongoDB Atlas Functions Guide

## Overview

This guide explains how to call the serverless functions from your React application.

## Functions Available

### 1. promotePost(postId)

Promotes a post to 'published' status. Only callable by super_admin users.

#### Parameters
- `postId` (string): The ObjectId of the post to promote

#### Returns
- Updated post document with `status: 'published'` and `published_at` timestamp

#### Usage in React

```typescript
import { useAuth } from '@/app/contexts/AuthContext';

export const usePromotePost = () => {
  const { user } = useAuth();

  const promotePost = async (postId: string) => {
    if (!user) throw new Error('User not authenticated');

    try {
      const result = await user.functions.promotePost(postId);
      return result;
    } catch (error) {
      console.error('Error promoting post:', error);
      throw error;
    }
  };

  return { promotePost };
};

// In your component:
const { promotePost } = usePromotePost();

const handleApprove = async (postId: string) => {
  try {
    await promotePost(postId);
    toast.success('Post approved!');
  } catch (error) {
    toast.error('Failed to approve post');
  }
};
```

---

### 2. rejectPost(postId, reason)

Rejects a post and sets it to 'rejected' status. Only callable by super_admin users.

#### Parameters
- `postId` (string): The ObjectId of the post to reject
- `reason` (string): Reason for rejection (shown to author)

#### Returns
- Updated post document with `status: 'rejected'` and `rejection_reason`

#### Usage in React

```typescript
import { useAuth } from '@/app/contexts/AuthContext';

export const useRejectPost = () => {
  const { user } = useAuth();

  const rejectPost = async (postId: string, reason: string) => {
    if (!user) throw new Error('User not authenticated');

    try {
      const result = await user.functions.rejectPost(postId, reason);
      return result;
    } catch (error) {
      console.error('Error rejecting post:', error);
      throw error;
    }
  };

  return { rejectPost };
};

// In your component:
const { rejectPost } = useRejectPost();

const handleReject = async (postId: string, reason: string) => {
  try {
    await rejectPost(postId, reason);
    toast.success('Post rejected');
  } catch (error) {
    toast.error('Failed to reject post');
  }
};
```

---

## Complete React Hook Example

Create `/src/app/hooks/usePostActions.ts`:

```typescript
import { useAuth } from '@/app/contexts/AuthContext';
import { toast } from 'sonner';

interface PostActionsReturn {
  approvePost: (postId: string) => Promise<void>;
  rejectPost: (postId: string, reason: string) => Promise<void>;
  isLoading: boolean;
}

export const usePostActions = (): PostActionsReturn => {
  const { user, hasRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const approvePost = async (postId: string) => {
    if (!user) {
      toast.error('User not authenticated');
      return;
    }

    if (!hasRole('super_admin')) {
      toast.error('Only super admins can approve posts');
      return;
    }

    setIsLoading(true);
    try {
      await user.functions.promotePost(postId);
      toast.success('Post approved and published!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to approve post');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const rejectPost = async (postId: string, reason: string) => {
    if (!user) {
      toast.error('User not authenticated');
      return;
    }

    if (!hasRole('super_admin')) {
      toast.error('Only super admins can reject posts');
      return;
    }

    if (!reason.trim()) {
      toast.error('Rejection reason is required');
      return;
    }

    setIsLoading(true);
    try {
      await user.functions.rejectPost(postId, reason);
      toast.success('Post rejected');
    } catch (error: any) {
      toast.error(error.message || 'Failed to reject post');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    approvePost,
    rejectPost,
    isLoading,
  };
};
```

### Using the Hook in Components

```typescript
import { usePostActions } from '@/app/hooks/usePostActions';

export const ApprovalsDashboard = () => {
  const { approvePost, rejectPost, isLoading } = usePostActions();

  return (
    <div>
      <Button 
        onClick={() => approvePost(postId)} 
        disabled={isLoading}
      >
        Approve
      </Button>
      
      <Button 
        onClick={() => rejectPost(postId, 'Does not meet guidelines')} 
        disabled={isLoading}
      >
        Reject
      </Button>
    </div>
  );
};
```

---

## Database Trigger: notifyAdminOnSubmit

This trigger automatically runs when a post status changes to 'pending'.

### How It Works

1. Crew member submits a post (changes status to 'pending')
2. MongoDB detects the change via trigger
3. Function finds all super_admin users
4. Creates notification documents for each admin
5. Change Streams push notifications to connected clients

### Viewing Notifications

```typescript
import { useEffect, useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { DATABASE_NAME, COLLECTIONS } from '@/config/realm';

export const useNotifications = () => {
  const { user, userData } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user || !userData) return;

    const fetchNotifications = async () => {
      const mongodb = user.mongoClient('mongodb-atlas');
      const collection = mongodb
        .db(DATABASE_NAME)
        .collection(COLLECTIONS.NOTIFICATIONS);

      const result = await collection
        .find({ user_id: userData._id, is_read: false })
        .sort({ created_at: -1 })
        .limit(10);

      setNotifications(result);
    };

    fetchNotifications();

    // Watch for new notifications
    const watchNotifications = async () => {
      const mongodb = user.mongoClient('mongodb-atlas');
      const collection = mongodb
        .db(DATABASE_NAME)
        .collection(COLLECTIONS.NOTIFICATIONS);

      for await (const change of collection.watch({ 
        filter: { 
          'fullDocument.user_id': userData._id,
          'fullDocument.is_read': false 
        }
      })) {
        if (change.operationType === 'insert') {
          setNotifications(prev => [change.fullDocument, ...prev]);
        }
      }
    };

    watchNotifications();
  }, [user, userData]);

  return notifications;
};
```

---

## Error Handling

All functions include error handling. Common errors:

### "User must be authenticated"
- User is not logged in
- Session expired
- Solution: Redirect to login page

### "Only super_admin users can promote/reject posts"
- User doesn't have correct role
- Solution: Check role before showing UI

### "Post not found"
- Invalid postId
- Post was deleted
- Solution: Refresh post list

### Example Error Handler

```typescript
const handleError = (error: any) => {
  if (error.message.includes('authenticated')) {
    toast.error('Session expired. Please log in again.');
    navigate('/admin/login');
  } else if (error.message.includes('super_admin')) {
    toast.error('You do not have permission to perform this action.');
  } else if (error.message.includes('not found')) {
    toast.error('Post no longer exists.');
  } else {
    toast.error('An unexpected error occurred.');
  }
  console.error('Function error:', error);
};
```

---

## Testing Functions

### Using MongoDB Atlas UI

1. Go to App Services → Functions
2. Select a function
3. Click "Run" tab
4. Provide test input:
   ```json
   {
     "postId": "507f1f77bcf86cd799439011"
   }
   ```
5. Click "Run Function"

### Using Console

```javascript
// In your browser console (when logged in):
const user = app.currentUser;

// Test promotePost
await user.functions.promotePost('507f1f77bcf86cd799439011');

// Test rejectPost
await user.functions.rejectPost(
  '507f1f77bcf86cd799439011', 
  'Test rejection reason'
);
```

---

## Performance Considerations

### Caching
Consider caching function results:

```typescript
import { useQuery } from '@tanstack/react-query';

export const usePost = (postId: string) => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['post', postId],
    queryFn: async () => {
      const mongodb = user.mongoClient('mongodb-atlas');
      const collection = mongodb.db(DATABASE_NAME).collection(COLLECTIONS.POSTS);
      return await collection.findOne({ _id: new BSON.ObjectId(postId) });
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
};
```

### Batch Operations
For bulk approvals:

```typescript
const approveBatch = async (postIds: string[]) => {
  const promises = postIds.map(id => user.functions.promotePost(id));
  const results = await Promise.allSettled(promises);
  
  const succeeded = results.filter(r => r.status === 'fulfilled').length;
  const failed = results.filter(r => r.status === 'rejected').length;
  
  toast.success(`Approved ${succeeded} posts. ${failed} failed.`);
};
```

---

## Security Best Practices

1. **Always validate user role before calling functions**
   ```typescript
   if (!hasRole('super_admin')) {
     return; // Don't even attempt the call
   }
   ```

2. **Never expose function logic in frontend**
   - Functions run server-side
   - Frontend only calls them
   - Backend enforces all security

3. **Sanitize inputs**
   ```typescript
   const reason = rejectionReason.trim();
   if (reason.length < 10) {
     toast.error('Reason must be at least 10 characters');
     return;
   }
   ```

4. **Handle all errors gracefully**
   - Never expose internal error details to users
   - Log errors for debugging
   - Show user-friendly messages

---

## Monitoring

### Logging Function Calls

In Atlas App Services:
1. Go to Functions → Your Function
2. Click "Logs" tab
3. View execution logs, errors, and performance

### Adding Custom Logs

In your function code:

```javascript
exports = async function promotePost(postId) {
  console.log('[promotePost] Starting execution', { postId });
  
  try {
    // ... function logic
    console.log('[promotePost] Successfully promoted post');
    return result;
  } catch (error) {
    console.error('[promotePost] Error:', error.message);
    throw error;
  }
};
```

---

## Advanced: Creating New Functions

### Step 1: Define Function in Atlas

1. Go to App Services → Functions
2. Click "Create New Function"
3. Name: `yourFunctionName`
4. Authentication: System
5. Can Evaluate: Yes

### Step 2: Write Function Code

```javascript
exports = async function yourFunctionName(param1, param2) {
  const mongodb = context.services.get('mongodb-atlas');
  const collection = mongodb.db('quantum_aerospace').collection('posts');
  
  // Your logic here
  
  return result;
};
```

### Step 3: Call from React

```typescript
const result = await user.functions.yourFunctionName(param1, param2);
```

---

## Troubleshooting

### Function not available
- Check function name matches exactly
- Ensure function is deployed
- Verify Can Evaluate is enabled

### Permission denied
- Check user is authenticated
- Verify user has correct role
- Review function permissions in Atlas

### Timeout errors
- Functions have 90-second timeout
- Optimize database queries
- Use indexes for better performance

---

For more information, see:
- [MongoDB Atlas Functions Documentation](https://docs.mongodb.com/realm/functions/)
- [Realm Web SDK Guide](https://docs.mongodb.com/realm/web/)
- Main [Setup Guide](../SETUP_GUIDE.md)
