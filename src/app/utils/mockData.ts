import * as Realm from 'realm-web';
import { UserData, UserRole } from '@/app/contexts/AuthContext';

// Mock user for development (when MongoDB Atlas is not connected)
export const createMockUser = (role: UserRole = 'crew'): UserData => ({
  _id: new Realm.BSON.ObjectId(),
  auth_id: 'mock-auth-id',
  email: role === 'super_admin' ? 'admin@quantumaero.space' : 'crew@quantumaero.space',
  role,
  name: role === 'super_admin' ? 'Mission Commander' : 'Crew Member',
  department: role === 'super_admin' ? 'Command' : 'Engineering',
  created_at: new Date(),
});

export interface Post {
  _id: Realm.BSON.ObjectId;
  title: string;
  slug: string;
  content: string;
  media_url: string[];
  category: 'Journal' | 'Event' | 'News';
  status: 'draft' | 'pending' | 'published' | 'rejected';
  author_id: Realm.BSON.ObjectId;
  approved_by?: Realm.BSON.ObjectId;
  created_at: Date;
  published_at?: Date;
  rejection_reason?: string;
}

export const mockPosts: Post[] = [
  {
    _id: new Realm.BSON.ObjectId(),
    title: 'First Orbital Insertion Successful',
    slug: 'first-orbital-insertion-successful',
    content: `Today marks a historic achievement for Quantum Aerospace. Our primary mission phase has been completed successfully with the spacecraft achieving stable orbit around the target body.\n\nThe insertion burn lasted 18 minutes and 42 seconds, perfectly executing the calculated trajectory. All systems reported nominal status throughout the maneuver.\n\n### Mission Highlights\n- Velocity change: 1,847 m/s\n- Orbital period: 4.2 hours\n- Altitude: 412 km x 398 km\n\nThe crew is in excellent spirits and preparing for the next phase of operations.`,
    media_url: [],
    category: 'Journal',
    status: 'published',
    author_id: new Realm.BSON.ObjectId(),
    approved_by: new Realm.BSON.ObjectId(),
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    published_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    _id: new Realm.BSON.ObjectId(),
    title: 'Quantum Drive Test Results',
    slug: 'quantum-drive-test-results',
    content: `The experimental quantum propulsion system has exceeded all initial performance metrics during today's test sequence.\n\nKey findings from the 6-hour test window:\n- Sustained thrust: 125% of baseline\n- Energy efficiency: 0.92 (theoretical maximum: 0.94)\n- Zero anomalies detected\n\nThese results pave the way for extended duration missions beyond current capabilities.`,
    media_url: [],
    category: 'News',
    status: 'published',
    author_id: new Realm.BSON.ObjectId(),
    approved_by: new Realm.BSON.ObjectId(),
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    published_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    _id: new Realm.BSON.ObjectId(),
    title: 'Weekly Mission Briefing Scheduled',
    slug: 'weekly-mission-briefing-scheduled',
    content: `All crew members are required to attend the weekly mission briefing on Friday at 14:00 UTC.\n\n**Agenda:**\n1. Systems status review\n2. Upcoming EVA preparations\n3. Science experiment updates\n4. Q&A session\n\nBriefing will be held in the main conference module.`,
    media_url: [],
    category: 'Event',
    status: 'published',
    author_id: new Realm.BSON.ObjectId(),
    approved_by: new Realm.BSON.ObjectId(),
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    published_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    _id: new Realm.BSON.ObjectId(),
    title: 'Communications Array Malfunction',
    slug: 'communications-array-malfunction',
    content: `Draft report on the intermittent issues with the primary communications array. Diagnostics are ongoing.\n\nPreliminary findings suggest a software timing issue rather than hardware failure. Team is working on a patch.`,
    media_url: [],
    category: 'Journal',
    status: 'pending',
    author_id: new Realm.BSON.ObjectId(),
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    _id: new Realm.BSON.ObjectId(),
    title: 'Personal Reflections - Day 42',
    slug: 'personal-reflections-day-42',
    content: `It's been six weeks since launch. The view never gets old...\n\nThis is a draft of my personal journal entry. Still working on the wording.`,
    media_url: [],
    category: 'Journal',
    status: 'draft',
    author_id: new Realm.BSON.ObjectId(),
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
];

export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};
