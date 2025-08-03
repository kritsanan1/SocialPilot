import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Menu, Plus, Sparkles } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={onMenuClick}
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          {/* AI Assistant Badge */}
          <Badge className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
            <Sparkles className="w-4 h-4" />
            <span>{t('post.aiEnhanced')}</span>
          </Badge>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </Button>
          
          {/* Quick Actions */}
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            {t('post.postNow')}
          </Button>
          
          {/* Logout */}
          <Button
            variant="outline"
            onClick={() => window.location.href = '/api/logout'}
          >
            {t('general.logout')}
          </Button>
        </div>
      </div>
    </header>
  );
}
