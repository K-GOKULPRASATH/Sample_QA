import React from 'react';
import { Link, useLocation } from 'react-router';
import { LogOut, Bell, User, Rocket } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { useAuth } from '@/app/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';

export const AdminNav: React.FC = () => {
  const { userData, logout, hasRole } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2 text-white">
            <Rocket className="w-6 h-6 text-cyan-400" />
            <span className="text-xl font-bold">Mission Control</span>
          </Link>

          <div className="flex items-center gap-6">
            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-4">
              {hasRole('crew') && (
                <Link
                  to="/admin/workspace"
                  className={`transition-colors ${
                    isActive('/admin/workspace')
                      ? 'text-cyan-400 font-semibold'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Workspace
                </Link>
              )}
              {hasRole('super_admin') && (
                <Link
                  to="/admin/approvals"
                  className={`transition-colors ${
                    isActive('/admin/approvals')
                      ? 'text-cyan-400 font-semibold'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Approvals
                </Link>
              )}
              <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                Public Site
              </Link>
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative text-gray-300 hover:text-white">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 min-w-[1.25rem] h-5">
                3
              </Badge>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 text-white">
                  <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <span className="hidden md:block">{userData?.name || 'User'}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-slate-800 border-slate-700">
                <DropdownMenuLabel className="text-white">
                  <div>
                    <p className="font-semibold">{userData?.name}</p>
                    <p className="text-xs text-gray-400">{userData?.email}</p>
                    <Badge className="mt-1 bg-cyan-500/20 text-cyan-300 text-xs">
                      {userData?.role === 'super_admin' ? 'Super Admin' : 'Crew'}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-slate-700" />
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-slate-700">
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-slate-700">
                  Preferences
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-slate-700" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-400 hover:text-red-300 hover:bg-slate-700"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};