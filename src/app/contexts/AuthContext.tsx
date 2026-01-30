import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as Realm from 'realm-web';
import { getRealmApp, DATABASE_NAME, COLLECTIONS } from '@/config/realm';

export type UserRole = 'super_admin' | 'crew' | 'public';

export interface UserData {
  _id: Realm.BSON.ObjectId;
  auth_id: string;
  email: string;
  role: UserRole;
  name: string;
  department?: string;
  created_at: Date;
}

interface AuthContextType {
  user: Realm.User | null;
  userData: UserData | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, department?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUserData: () => Promise<void>;
  hasRole: (role: UserRole | UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<Realm.User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const app = getRealmApp();

  // Fetch user data from MongoDB
  const fetchUserData = async (realmUser: Realm.User): Promise<UserData | null> => {
    try {
      const mongodb = realmUser.mongoClient('mongodb-atlas');
      const usersCollection = mongodb.db(DATABASE_NAME).collection(COLLECTIONS.USERS);
      
      const data = await usersCollection.findOne({ auth_id: realmUser.id });
      
      if (data) {
        return data as UserData;
      }
      return null;
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  };

  // Check for existing user on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = app.currentUser;
        if (currentUser) {
          setUser(currentUser);
          const data = await fetchUserData(currentUser);
          setUserData(data);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const refreshUserData = async () => {
    if (user) {
      const data = await fetchUserData(user);
      setUserData(data);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const credentials = Realm.Credentials.emailPassword(email, password);
      const realmUser = await app.logIn(credentials);
      setUser(realmUser);
      
      const data = await fetchUserData(realmUser);
      setUserData(data);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    email: string,
    password: string,
    name: string,
    department?: string
  ) => {
    try {
      setIsLoading(true);
      
      // Register the user with Realm
      await app.emailPasswordAuth.registerUser({ email, password });
      
      // Log in the newly registered user
      const credentials = Realm.Credentials.emailPassword(email, password);
      const realmUser = await app.logIn(credentials);
      
      // Create user document in MongoDB
      const mongodb = realmUser.mongoClient('mongodb-atlas');
      const usersCollection = mongodb.db(DATABASE_NAME).collection(COLLECTIONS.USERS);
      
      const newUserData: Partial<UserData> = {
        auth_id: realmUser.id,
        email,
        role: 'crew', // Default role
        name,
        department,
        created_at: new Date(),
      };
      
      await usersCollection.insertOne(newUserData);
      
      setUser(realmUser);
      const data = await fetchUserData(realmUser);
      setUserData(data);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      if (user) {
        await user.logOut();
      }
      setUser(null);
      setUserData(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const hasRole = (role: UserRole | UserRole[]): boolean => {
    if (!userData) return false;
    if (Array.isArray(role)) {
      return role.includes(userData.role);
    }
    return userData.role === role;
  };

  const value: AuthContextType = {
    user,
    userData,
    isAuthenticated: !!user && !!userData,
    isLoading,
    login,
    register,
    logout,
    refreshUserData,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
