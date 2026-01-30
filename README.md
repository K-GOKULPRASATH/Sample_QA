# Quantum Aerospace CMS

![Quantum Aerospace](https://img.shields.io/badge/Quantum-Aerospace-cyan)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

A full-stack enterprise content management system for space exploration missions, featuring a stunning public website and powerful admin dashboard.

## 🌟 Features

### Public Website (Deep Space Theme)
- **Animated Starfield Background**: Immersive space atmosphere with moving stars
- **Mission Journal**: Published posts with category filtering (Journal, Events, News)
- **About Page**: Company history and milestone timeline
- **Events Calendar**: Upcoming mission briefings and activities
- **Contact Page**: Multiple communication channels
- **Responsive Design**: Works seamlessly on desktop and mobile

### Admin Dashboard (Mission Control)
- **Role-Based Access Control**: Super Admin and Crew member roles
- **Crew Workspace**: Create, edit, and submit posts for approval
- **Approval System**: Super admins can review, approve, or reject submissions
- **Real-Time Notifications**: Instant updates via MongoDB Change Streams
- **Draft Management**: Save work in progress
- **Status Tracking**: Monitor post lifecycle (draft → pending → published/rejected)

### Backend (MongoDB Atlas App Services)
- **Serverless Functions**: `promotePost()` and `rejectPost()`
- **Database Triggers**: Auto-notifications when content is submitted
- **Advanced RBAC**: Collection-level and field-level permissions
- **Change Streams**: Real-time data synchronization
- **Email/Password Auth**: Secure user authentication

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Public Website │────▶│  Realm Web SDK   │────▶│  MongoDB Atlas  │
│  (React + TW)   │     │  Authentication  │     │  App Services   │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                                                           │
┌─────────────────┐                                       │
│ Admin Dashboard │──────────────────────────────────────┤
│  (React + MUI)  │                                       │
└─────────────────┘                                       ▼
                                                  ┌────────────────┐
                                                  │   Collections  │
                                                  ├────────────────┤
                                                  │ • users        │
                                                  │ • posts        │
                                                  │ • messages     │
                                                  │ • notifications│
                                                  └────────────────┘
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure MongoDB Atlas

Follow the detailed guide in [`SETUP_GUIDE.md`](./SETUP_GUIDE.md) to:
1. Create MongoDB Atlas account
2. Set up App Services
3. Configure authentication
4. Apply database rules
5. Create serverless functions
6. Set up triggers

### 3. Update Configuration

Edit `/src/config/realm.ts`:

```typescript
export const REALM_APP_ID = 'your-app-services-id-here';
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

### 5. Access Admin Dashboard

1. Go to `/admin/login`
2. Use demo logins (development) or register a new account
3. Crew members can access `/admin/workspace`
4. Super admins can access `/admin/approvals`

## 📁 Project Structure

```
quantum-aerospace-cms/
├── mongodb-config/              # MongoDB Atlas configuration
│   ├── schema.json             # Database schema and indexes
│   ├── rules.json              # RBAC rules for collections
│   ├── triggers/               # Database triggers
│   │   └── notifyAdminOnSubmit.json
│   └── functions/              # Serverless functions
│       ├── promotePost.js
│       ├── rejectPost.js
│       └── notifyAdminOnSubmitHandler.js
│
├── src/
│   ├── config/
│   │   └── realm.ts            # Realm Web SDK configuration
│   │
│   ├── app/
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx # Authentication context & hooks
│   │   │
│   │   ├── components/
│   │   │   ├── public/         # Public website components
│   │   │   │   ├── StarfieldBackground.tsx
│   │   │   │   └── PublicNav.tsx
│   │   │   │
│   │   │   ├── admin/          # Admin dashboard components
│   │   │   │   └── AdminNav.tsx
│   │   │   │
│   │   │   └── ui/             # Reusable UI components (shadcn/ui)
│   │   │
│   │   ├── pages/
│   │   │   ├── public/         # Public pages
│   │   │   │   ├── Home.tsx
│   │   │   │   ├── About.tsx
│   │   │   │   ├── Journal.tsx
│   │   │   │   ├── Events.tsx
│   │   │   │   └── Connect.tsx
│   │   │   │
│   │   │   └── admin/          # Admin pages
│   │   │       ├── Login.tsx
│   │   │       ├── CrewWorkspace.tsx
│   │   │       └── ApprovalsDashboard.tsx
│   │   │
│   │   ├── utils/
│   │   │   └── mockData.ts     # Mock data for development
│   │   │
│   │   └── App.tsx             # Main application with routing
│   │
│   └── styles/                 # Global styles
│
├── SETUP_GUIDE.md              # Detailed setup instructions
└── README.md                   # This file
```

## 🎨 Technology Stack

### Frontend
- **React 18.3.1**: UI framework
- **TypeScript**: Type safety
- **React Router DOM 7.x**: Client-side routing
- **Tailwind CSS v4**: Utility-first styling
- **Motion (Framer Motion)**: Animations
- **shadcn/ui**: Pre-built components
- **Lucide React**: Icon library
- **Sonner**: Toast notifications

### Backend
- **MongoDB Atlas**: Cloud database
- **Realm Web SDK 2.0.1**: Authentication & data access
- **App Services**: Serverless functions
- **Change Streams**: Real-time updates
- **Triggers**: Automated workflows

### Development
- **Vite 6.x**: Build tool
- **ESLint**: Code linting
- **PostCSS**: CSS processing

## 🔐 User Roles & Permissions

### Public (Unauthenticated)
- ✅ View published posts
- ❌ Cannot create or edit content
- ❌ No dashboard access

### Crew Member
- ✅ Create and edit own posts
- ✅ Save drafts
- ✅ Submit posts for approval
- ✅ View own submissions status
- ❌ Cannot publish directly
- ❌ Cannot approve other's posts

### Super Admin
- ✅ All crew member permissions
- ✅ Review pending posts
- ✅ Approve/reject submissions
- ✅ Provide rejection feedback
- ✅ View all users and posts
- ✅ Full database access

## 📊 Database Collections

### users
```javascript
{
  _id: ObjectId,
  auth_id: String,        // Linked to Realm Auth
  email: String,          // Unique
  role: String,           // 'super_admin' | 'crew'
  name: String,
  department: String,
  created_at: Date
}
```

### posts
```javascript
{
  _id: ObjectId,
  title: String,
  slug: String,           // Unique, URL-friendly
  content: String,        // Supports markdown
  media_url: [String],
  category: String,       // 'Journal' | 'Event' | 'News'
  status: String,         // 'draft' | 'pending' | 'published' | 'rejected'
  author_id: ObjectId,    // Ref: users
  approved_by: ObjectId,  // Ref: users (admin)
  created_at: Date,
  published_at: Date,
  rejection_reason: String
}
```

### messages
```javascript
{
  _id: ObjectId,
  sender_id: ObjectId,    // Ref: users
  receiver_id: ObjectId,  // Ref: users
  message_body: String,
  is_read: Boolean,
  timestamp: Date
}
```

### notifications
```javascript
{
  _id: ObjectId,
  type: String,           // 'post_submitted' | 'post_approved' | 'post_rejected'
  post_id: ObjectId,      // Ref: posts
  user_id: ObjectId,      // Ref: users (recipient)
  message: String,
  created_at: Date,
  is_read: Boolean
}
```

## 🔄 Workflow

### Content Creation Flow

```
Crew Member Creates Post
        │
        ▼
   Save as Draft ──────┐
        │              │
        ▼              │
Submit for Approval    │
        │              │
        ▼              │
   [Pending Status]    │
        │              │
        ▼              ▼
Super Admin Reviews    Edit Draft
        │
    ┌───┴───┐
    ▼       ▼
Approve   Reject
    │       │
    ▼       ▼
Published  [Rejected Status]
            │
            ▼
    Crew Can Edit & Resubmit
```

### Real-Time Notifications

```
Post Status Change
        │
        ▼
   Database Trigger
        │
        ▼
Notification Created
        │
        ▼
Change Stream Event
        │
        ▼
UI Updates Instantly
```

## 🎯 Key Features Explained

### Starfield Background Animation
Uses HTML5 Canvas to render and animate 200 stars with randomized properties (position, speed, opacity) creating a realistic deep space effect.

### Role-Based Access Control (RBAC)
MongoDB Atlas rules enforce permissions at the database level, ensuring security even if frontend is compromised. Field-level permissions prevent crew members from modifying post status directly.

### Serverless Functions
Backend logic runs in MongoDB Atlas without managing servers:
- **promotePost**: Validates admin role, updates post status, timestamps, and creates notifications
- **rejectPost**: Similar to promote but sets rejected status and stores reason
- **notifyAdminOnSubmit**: Triggered automatically when post becomes 'pending'

### Change Streams
Real-time MongoDB feature that pushes database changes to connected clients without polling, enabling instant dashboard updates.

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Style

- TypeScript for type safety
- Functional React components with hooks
- Tailwind CSS for styling
- ESLint for code quality

### Adding New Features

1. **New Page**: Create component in `/src/app/pages/`
2. **New Route**: Add to `App.tsx` routing
3. **New Collection**: Define in MongoDB Atlas + add rules
4. **New Function**: Create in Atlas App Services
5. **New Component**: Add to `/src/app/components/`

## 📸 Screenshots

### Public Website
- **Home**: Hero section with gradient text, feature cards, mission statement
- **Journal**: Grid layout with category filters, glassmorphism cards
- **About**: Timeline of company milestones

### Admin Dashboard
- **Workspace**: Post editor with markdown support, status management
- **Approvals**: Table view with approve/reject actions, preview modal
- **Navigation**: Role-based menu items, user dropdown

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### MongoDB Atlas Static Hosting

1. Build project: `npm run build`
2. Go to Atlas App Services → Hosting
3. Upload files from `dist/` directory

## 🐛 Troubleshooting

See [`SETUP_GUIDE.md`](./SETUP_GUIDE.md) for detailed troubleshooting steps.

Common issues:
- Authentication errors → Check App Services configuration
- CORS errors → Verify allowed domains in Atlas
- Real-time not working → Check Change Streams availability

## 📚 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Detailed configuration steps
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Realm Web SDK](https://docs.mongodb.com/realm/web/)
- [React Router](https://reactrouter.com/)

## 🤝 Contributing

This is a demonstration project. For production use:
1. Add comprehensive error handling
2. Implement input validation
3. Add unit and integration tests
4. Set up CI/CD pipeline
5. Add monitoring and logging
6. Implement rate limiting
7. Add image upload functionality
8. Enhance security measures

## 📄 License

MIT License - Feel free to use this project as a starting point for your own CMS.

## 🙏 Acknowledgments

- MongoDB Atlas for serverless backend
- Tailwind CSS for styling system
- shadcn/ui for component library
- Lucide for beautiful icons
- Unsplash for space imagery

---

**Made with 🚀 for space exploration enthusiasts**

For questions or support, refer to the [Setup Guide](./SETUP_GUIDE.md) or MongoDB community forums.
