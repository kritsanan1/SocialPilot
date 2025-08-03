import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Heart, MessageCircle, Repeat2 } from 'lucide-react';
import { SiTiktok } from 'react-icons/si';
import { formatDistanceToNow } from 'date-fns';

const platformIcons = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  tiktok: SiTiktok,
  youtube: Youtube,
};

const platformColors = {
  facebook: 'text-blue-600',
  twitter: 'text-blue-400',
  instagram: 'text-pink-500',
  linkedin: 'text-blue-700',
  tiktok: 'text-gray-900 dark:text-white',
  youtube: 'text-red-600',
};

export function RecentPosts() {
  const { t } = useTranslation();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['/api/posts'],
    select: (data: any) => data.slice(0, 5), // Show only latest 5 posts
  }) as { data: any[]; isLoading: boolean };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('recent.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-gray-500 dark:text-gray-400">
            {t('general.loading')}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{t('recent.title')}</CardTitle>
          <Button variant="ghost" size="sm">
            {t('recent.viewAll')}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        {posts.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No posts yet
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post: any) => {
              const mainPlatform = post.platforms?.[0] || 'facebook';
              const IconComponent = platformIcons[mainPlatform as keyof typeof platformIcons] || Facebook;
              const iconColor = platformColors[mainPlatform as keyof typeof platformColors] || 'text-gray-600';
              
              const timeAgo = post.publishedAt 
                ? formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })
                : post.scheduledAt
                  ? `Scheduled for ${new Date(post.scheduledAt).toLocaleString()}`
                  : 'Draft';

              return (
                <div 
                  key={post.id}
                  className="flex items-start space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <IconComponent className={`w-4 h-4 ${iconColor}`} />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 dark:text-white truncate">
                      {post.content}
                    </p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-gray-500">{timeAgo}</span>
                      {post.analytics && (
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span className="flex items-center">
                            <Heart className="w-3 h-3 mr-1" />
                            {post.analytics.likes || 0}
                          </span>
                          <span className="flex items-center">
                            <MessageCircle className="w-3 h-3 mr-1" />
                            {post.analytics.comments || 0}
                          </span>
                          <span className="flex items-center">
                            <Repeat2 className="w-3 h-3 mr-1" />
                            {post.analytics.shares || 0}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <Badge 
                      variant={post.status === 'published' ? 'default' : 
                              post.status === 'scheduled' ? 'secondary' : 'outline'}
                      className={
                        post.status === 'published' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : post.status === 'scheduled'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : ''
                      }
                    >
                      {post.status === 'published' && t('recent.published')}
                      {post.status === 'scheduled' && t('recent.scheduled')}
                      {post.status === 'draft' && 'Draft'}
                      {post.status === 'failed' && 'Failed'}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
