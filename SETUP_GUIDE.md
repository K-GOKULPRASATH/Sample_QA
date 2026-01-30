# Quantum Aerospace CMS - Setup Guide

## 🚀 Project Overview

This is a complete enterprise content management system with:
- **Public Website**: Deep space themed frontend with journal, events, and news
- **Admin Dashboard**: Mission Control interface for content creation and approval
- **MongoDB Atlas Integration**: Serverless backend with Realm Web SDK
- **Role-Based Access Control**: Super Admin and Crew member roles

---

## 📋 Prerequisites

1. Node.js 18+ installed
2. MongoDB Atlas account (free tier available)
3. Basic understanding of React and MongoDB

---

## 🔧 MongoDB Atlas Setup

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account and new cluster
3. Create a database named `quantum_aerospace`

### Step 2: Set Up App Services

1. In your MongoDB Atlas dashboard, go to **App Services**
2. Click **Create a New App**
3. Name it "Quantum Aerospace CMS"
4. Link it to your cluster
5. Copy your **App ID** (you'll need this)

### Step 3: Configure Authentication

1. In App Services, go to **Authentication**
2. Enable **Email/Password** authentication
3. Configure email confirmation settings (or disable for development)
4. **Enable Custom User Data**:
   - Database: `quantum_aerospace`
   - Collection: `users`
   - User ID field: `auth_id`

### Step 4: Set Up Database Rules

1. Go to **Rules** in App Services
2. Create rules for each collection using the configurations in `/mongodb-config/rules.json`
3. Apply the following access patterns:

**Posts Collection Rules:**
- Public: Read only published posts
- Crew: Read own posts, write with draft/pending status
- Super Admin: Full access

**Users Collection Rules:**
- Owner: Read/write own profile (except role field)
- Super Admin: Full access

**Messages Collection Rules:**
- Owner: Read/write messages where user is sender or receiver

**Notifications Collection Rules:**
- Owner: Read own notifications, mark as read
- Super Admin: Full access

### Step 5: Create Database Triggers

1. Go to **Triggers** in App Services
2. Create trigger: **notifyAdminOnSubmit**
   - Type: Database
   - Trigger on: Update operations
   - Collection: `posts`
   - Match expression: `{ "updateDescription.updatedFields.status": "pending" }`
   - Function: Copy code from `/mongodb-config/functions/notifyAdminOnSubmitHandler.js`

### Step 6: Create Atlas Functions

1. Go to **Functions** in App Services
2. Create function: **promotePost**
   - Copy code from `/mongodb-config/functions/promotePost.js`
   - Authentication: System
   - Can evaluate: Yes
   
3. Create function: **rejectPost**
   - Copy code from `/mongodb-config/functions/rejectPost.js`
   - Authentication: System
   - Can evaluate: Yes

### Step 7: Add Indexes

Use MongoDB Compass or the Atlas UI to add indexes from `/mongodb-config/schema.json`:

**users collection:**
```javascript
{ email: 1 }, { unique: true }
{ auth_id: 1 }, { unique: true }
```

**posts collection:**
```javascript
{ slug: 1 }, { unique: true }
{ author_id: 1 }
{ status: 1 }
{ category: 1 }
{ published_at: -1 }
```

---

## 🔐 Application Configuration

### Update Realm App ID

1. Open `/src/config/realm.ts`
2. Replace `'YOUR_APP_ID_HERE'` with your actual App Services App ID:

```typescript
export const REALM_APP_ID = 'your-app-services-id-here';
```

---

## 🎯 Running the Application

### Development Mode

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000` (or the Vite default port).

---

## 👥 User Roles & Access

### Creating Users

#### Method 1: Registration Form
1. Go to `/admin/login`
2. Use the "Register" tab
3. New users are created with `crew` role by default

#### Method 2: Demo Access (Development)
- **Crew Login**: Use the "Crew Login" button for mock crew access
- **Admin Login**: Use the "Admin Login" button for mock admin access

#### Method 3: Direct Database (Production)
To create a super admin:
1. Register a user normally
2. In MongoDB Atlas, find the user in the `users` collection
3. Update the `role` field to `"super_admin"`

---

## 📱 Application Structure

### Public Website (`/`)
- **Home**: Landing page with mission overview
- **About**: Company history and milestones
- **Journal**: Published posts grid with category filters
- **Events**: Upcoming events and briefings
- **Connect**: Contact information and crew portal link

### Admin Dashboard (`/admin`)
- **Workspace** (Crew): Create and manage posts
  - Create new posts
  - Save as drafts
  - Submit for approval
  - View pending submissions
  
- **Approvals** (Super Admin): Review and approve content
  - View all pending posts
  - Preview content
  - Approve or reject with reasons
  - Real-time notifications

---

## 🔄 Real-Time Features

### Change Streams (When Connected to MongoDB)

The application uses MongoDB Change Streams for real-time updates:

```typescript
// Example: Watch for post changes
const collection = mongodb.db('quantum_aerospace').collection('posts');

for await (const change of collection.watch()) {
  if (change.operationType === 'update') {
    // Handle real-time post updates
    console.log('Post updated:', change.fullDocument);
  }
}
```

### Implementing Change Streams

Add this to your components that need real-time updates:

```typescript
import { useEffect } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { DATABASE_NAME, COLLECTIONS } from '@/config/realm';

export const useRealtimePosts = (callback: (post: any) => void) => {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    const mongodb = user.mongoClient('mongodb-atlas');
    const collection = mongodb.db(DATABASE_NAME).collection(COLLECTIONS.POSTS);

    const watch = async () => {
      for await (const change of collection.watch()) {
        if (change.operationType === 'insert' || change.operationType === 'update') {
          callback(change.fullDocument);
        }
      }
    };

    watch();

    return () => {
      // Cleanup change stream
    };
  }, [user]);
};
```

---

## 🎨 Customization

### Themes

**Public Site (Deep Space)**:
- Colors defined in Tailwind classes
- Starfield background animation
- Glassmorphism effects

**Admin Dashboard (Professional Slate)**:
- Slate gray color scheme
- Material UI inspired components
- Clean, functional design

### Modifying Colors

Update Tailwind configuration or inline classes:
- Primary: `cyan-400` → Your color
- Secondary: `blue-500` → Your color
- Background: `slate-900` → Your color

---

## 📊 Database Schema Reference

### Collections

1. **users**
   - `_id`: ObjectId
   - `auth_id`: String (linked to Auth)
   - `email`: String (unique)
   - `role`: 'super_admin' | 'crew'
   - `name`: String
   - `department`: String

2. **posts**
   - `_id`: ObjectId
   - `title`: String
   - `slug`: String (unique)
   - `content`: String
   - `media_url`: Array<String>
   - `category`: 'Journal' | 'Event' | 'News'
   - `status`: 'draft' | 'pending' | 'published' | 'rejected'
   - `author_id`: ObjectId
   - `approved_by`: ObjectId
   - `created_at`: Date
   - `published_at`: Date

3. **messages**
   - `_id`: ObjectId
   - `sender_id`: ObjectId
   - `receiver_id`: ObjectId
   - `message_body`: String
   - `is_read`: Boolean
   - `timestamp`: Date

4. **notifications**
   - `_id`: ObjectId
   - `type`: 'post_submitted' | 'post_approved' | 'post_rejected'
   - `post_id`: ObjectId
   - `user_id`: ObjectId
   - `message`: String
   - `created_at`: Date
   - `is_read`: Boolean

---

## 🐛 Troubleshooting

### Common Issues

**"User must be authenticated" error:**
- Ensure MongoDB Atlas App Services is properly configured
- Check that the App ID is correct in `/src/config/realm.ts`
- Verify authentication is enabled in App Services

**Posts not appearing:**
- Check MongoDB rules are correctly applied
- Ensure posts have `status: 'published'` for public visibility
- Verify user roles are correctly set

**Real-time updates not working:**
- Change Streams require MongoDB Atlas (not available in free tier with all features)
- Ensure your cluster supports Change Streams
- Check network connectivity

### Development vs Production

**Development (without MongoDB Atlas):**
- Demo logins work with mock data
- Posts are stored in component state
- No persistent storage

**Production (with MongoDB Atlas):**
- Full authentication required
- Data persists in MongoDB
- Real-time updates via Change Streams
- Serverless functions for business logic

---

## 🚢 Deployment

### Recommended Platforms

1. **Vercel** (Recommended)
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   ```bash
   npm run build
   # Upload dist folder to Netlify
   ```

3. **MongoDB Atlas Static Hosting**
   - Build the project
   - Upload to Atlas App Services Static Hosting

### Environment Variables

Create `.env` file:
```
VITE_REALM_APP_ID=your-app-services-id
VITE_API_URL=your-api-url
```

---

## 📚 Additional Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Realm Web SDK](https://docs.mongodb.com/realm/web/)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## 🤝 Support

For issues specific to:
- **MongoDB Atlas**: Check [MongoDB Community Forums](https://www.mongodb.com/community/forums/)
- **Realm SDK**: See [Realm SDK Documentation](https://docs.mongodb.com/realm/)
- **React/Vite**: Refer to official documentation

---

## ✨ Features Roadmap

- [ ] Image upload to cloud storage
- [ ] Rich text editor integration
- [ ] Advanced search and filtering
- [ ] User messaging system implementation
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

**Built with ❤️ for space exploration enthusiasts**
