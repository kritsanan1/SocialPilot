import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';
import { PostCreationForm } from '@/components/PostCreationForm';
import { Calendar } from '@/components/Calendar';
import { Analytics } from '@/components/Analytics';
import { RecentPosts } from '@/components/RecentPosts';
import { Card, CardContent } from '@/components/ui/card';
import { 
  BarChart3, 
  Send, 
  Calendar as CalendarIcon, 
  Share2,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

export default function Dashboard() {
  const { user, isLoading } = useAuth() as { user: any; isLoading: boolean };
  const { t } = useTranslation();
  const { toast } = useToast();

  const { data: dashboardStats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/analytics/dashboard'],
    retry: false,
  }) as { data: any; isLoading: boolean };

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Unauthorized",
        description: t('notification.unauthorized'),
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, isLoading, toast, t]);

  // Show welcome message
  useEffect(() => {
    if (user) {
      const hasShownWelcome = sessionStorage.getItem('hasShownWelcome');
      if (!hasShownWelcome) {
        setTimeout(() => {
          toast({
            title: t('notification.welcome'),
            description: t('dashboard.subtitle'),
          });
        }, 1000);
        sessionStorage.setItem('hasShownWelcome', 'true');
      }
    }
  }, [user, toast, t]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">{t('general.loading')}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  const userName = user.firstName && user.lastName 
    ? `${user.firstName} ${user.lastName}`
    : user.firstName || 'User';

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              {t('dashboard.welcome', { name: userName })}
            </h2>
            <p className="text-blue-100">
              {t('dashboard.subtitle')}
            </p>
          </div>
          <div className="hidden md:block">
            <BarChart3 className="w-16 h-16 text-blue-100" />
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {t('dashboard.postsThisMonth')}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {statsLoading ? '...' : dashboardStats?.totalPosts || 0}
                </p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12%
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Send className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {t('dashboard.totalEngagement')}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {statsLoading ? '...' : `${dashboardStats?.totalEngagement || 0}`}
                </p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +8.3%
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {t('dashboard.scheduledPosts')}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {statsLoading ? '...' : dashboardStats?.scheduledPosts || 0}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t('dashboard.next', { time: '2:30 PM' })}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <CalendarIcon className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {t('dashboard.activePlatforms')}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {statsLoading ? '...' : Object.keys(dashboardStats?.platformBreakdown || {}).length || 0}
                </p>
                <div className="flex space-x-1 mt-1">
                  <span className="text-blue-600 text-sm">f</span>
                  <span className="text-blue-400 text-sm">𝕏</span>
                  <span className="text-pink-500 text-sm">📷</span>
                  <span className="text-blue-700 text-sm">in</span>
                  <span className="text-gray-900 dark:text-white text-sm">🎵</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                <Share2 className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Post Creation and Calendar */}
        <div className="lg:col-span-2 space-y-6">
          <PostCreationForm />
          <Calendar />
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          <Analytics />
          <RecentPosts />
          
          {/* Platform Performance */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {t('performance.title')}
              </h3>
              
              <div className="space-y-4">
                {Object.entries(dashboardStats?.platformBreakdown || {}).map(([platform, data]: [string, any]) => (
                  <div key={platform} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                        {platform}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {data.engagement}
                      </div>
                      <div className="text-xs text-green-600">
                        {data.posts} posts
                      </div>
                    </div>
                  </div>
                ))}
                
                {Object.keys(dashboardStats?.platformBreakdown || {}).length === 0 && (
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    No platform data yet
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
