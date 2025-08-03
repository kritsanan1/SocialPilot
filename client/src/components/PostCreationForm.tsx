import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { useTranslation } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { isUnauthorizedError } from '@/lib/authUtils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Save, 
  Eye, 
  Clock, 
  Send, 
  Sparkles,
  Upload,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';
import { SiTiktok } from 'react-icons/si';

const postSchema = z.object({
  content: z.string().min(1, 'Post content is required'),
  platforms: z.array(z.string()).min(1, 'At least one platform must be selected'),
  mediaUrls: z.array(z.string().url()).optional(),
  scheduledAt: z.string().optional(),
  profileKey: z.string().optional(),
});

type PostFormData = z.infer<typeof postSchema>;

const platforms = [
  { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
  { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'text-blue-400' },
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'text-pink-500' },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'text-blue-700' },
  { id: 'tiktok', name: 'TikTok', icon: SiTiktok, color: 'text-gray-900 dark:text-white' },
  { id: 'youtube', name: 'YouTube', icon: Youtube, color: 'text-red-600' },
];

export function PostCreationForm() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [mediaUrl, setMediaUrl] = useState('');
  const [showAISuggestions, setShowAISuggestions] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: '',
      platforms: [],
      mediaUrls: [],
      scheduledAt: '',
      profileKey: '',
    }
  });

  const watchedPlatforms = watch('platforms');
  const watchedContent = watch('content');

  const createPostMutation = useMutation({
    mutationFn: async (data: PostFormData & { publishNow?: boolean }) => {
      return await apiRequest('POST', '/api/posts', data);
    },
    onSuccess: (data, variables) => {
      const isScheduled = !!variables.scheduledAt;
      const isPublished = variables.publishNow;
      
      toast({
        title: t('general.success'),
        description: isScheduled 
          ? t('notification.postScheduled')
          : isPublished 
            ? t('notification.postPublished')
            : t('notification.postScheduled'),
      });
      
      // Invalidate and refetch posts
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/analytics/dashboard'] });
      
      // Reset form
      reset();
      setMediaUrl('');
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      
      toast({
        title: t('general.error'),
        description: t('error.postCreation'),
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: PostFormData, publishNow = false) => {
    const formData = {
      ...data,
      mediaUrls: mediaUrl ? [mediaUrl] : [],
      scheduledAt: data.scheduledAt ? new Date(data.scheduledAt).toISOString() : undefined,
      publishNow,
    };
    
    createPostMutation.mutate(formData);
  };

  const handlePlatformToggle = (platformId: string) => {
    const currentPlatforms = watchedPlatforms || [];
    const newPlatforms = currentPlatforms.includes(platformId)
      ? currentPlatforms.filter(p => p !== platformId)
      : [...currentPlatforms, platformId];
    
    setValue('platforms', newPlatforms);
  };

  const aiSuggestions = [
    "🎉 Exciting news! Our revolutionary new product is here...",
    "Innovation meets excellence in our latest product launch...",
    "🚀 Ready to transform your experience? Discover what's new...",
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{t('post.create')}</CardTitle>
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            <Sparkles className="w-3 h-3 mr-1" />
            {t('post.aiEnhanced')}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(data => onSubmit(data))} className="space-y-6">
          {/* Content Input */}
          <div>
            <Label htmlFor="content">{t('post.content')}</Label>
            <div className="relative">
              <Textarea
                id="content"
                {...register('content')}
                rows={4}
                placeholder={t('post.placeholder')}
                className="resize-none"
              />
              <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                <span className="text-xs text-gray-500">
                  {watchedContent?.length || 0}/280
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAISuggestions(!showAISuggestions)}
                  className="p-1 h-6 w-6"
                >
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </Button>
              </div>
            </div>
            {errors.content && (
              <p className="text-sm text-red-500 mt-1">{errors.content.message}</p>
            )}
            
            {/* AI Suggestions */}
            {showAISuggestions && (
              <div className="mt-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                    {t('post.aiSuggestions')}
                  </span>
                </div>
                <div className="space-y-2">
                  {aiSuggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      type="button"
                      variant="ghost"
                      className="w-full text-left p-2 h-auto text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-800 rounded whitespace-normal"
                      onClick={() => setValue('content', suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Platform Selection */}
          <div>
            <Label>{t('post.platforms')}</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
              {platforms.map((platform) => {
                const isSelected = watchedPlatforms?.includes(platform.id);
                const IconComponent = platform.icon;
                
                return (
                  <Button
                    key={platform.id}
                    type="button"
                    variant="outline"
                    className={`relative p-4 h-auto ${
                      isSelected 
                        ? 'border-primary bg-primary/10' 
                        : 'hover:border-primary/50'
                    }`}
                    onClick={() => handlePlatformToggle(platform.id)}
                  >
                    <div className="flex flex-col items-center space-y-2">
                      <IconComponent className={`w-5 h-5 ${platform.color}`} />
                      <span className="text-xs font-medium">{platform.name}</span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </Button>
                );
              })}
            </div>
            {errors.platforms && (
              <p className="text-sm text-red-500 mt-1">{errors.platforms.message}</p>
            )}
          </div>

          {/* Media Upload */}
          <div>
            <Label>{t('post.media')}</Label>
            <div className="space-y-3 mt-2">
              <Input
                type="url"
                placeholder={t('post.mediaPlaceholder')}
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
              />
              
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-primary transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t('post.uploadText')}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {t('post.uploadLimit')}
                </p>
              </div>
            </div>
          </div>

          {/* Scheduling */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="scheduledAt">{t('post.scheduleDate')}</Label>
              <Input
                id="scheduledAt"
                type="datetime-local"
                {...register('scheduledAt')}
              />
            </div>
            <div>
              <Label htmlFor="profileKey">{t('post.profileKey')}</Label>
              <Input
                id="profileKey"
                placeholder={t('post.profileKeyPlaceholder')}
                {...register('profileKey')}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <Button type="button" variant="outline">
                <Save className="w-4 h-4 mr-2" />
                {t('post.saveDraft')}
              </Button>
              <Button type="button" variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                {t('post.preview')}
              </Button>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button 
                type="button" 
                variant="outline"
                onClick={handleSubmit(data => onSubmit(data, true))}
                disabled={createPostMutation.isPending}
              >
                <Send className="w-4 h-4 mr-2" />
                {t('post.postNow')}
              </Button>
              <Button 
                type="submit"
                disabled={createPostMutation.isPending}
              >
                <Clock className="w-4 h-4 mr-2" />
                {createPostMutation.isPending ? t('general.loading') : t('post.schedule')}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
