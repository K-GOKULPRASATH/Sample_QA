import * as Realm from 'realm-web';

// Replace with your actual MongoDB Atlas App Services App ID
// Get this from your MongoDB Atlas dashboard
export const REALM_APP_ID = 'YOUR_APP_ID_HERE';

// Initialize the Realm App
let app: Realm.App | null = null;

export const getRealmApp = (): Realm.App => {
  if (!app) {
    app = new Realm.App({ id: REALM_APP_ID });
  }
  return app;
};

// Database and collection names
export const DATABASE_NAME = 'quantum_aerospace';

export const COLLECTIONS = {
  USERS: 'users',
  POSTS: 'posts',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications',
} as const;
