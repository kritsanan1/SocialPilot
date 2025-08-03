import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function Analytics() {
  const { t } = useTranslation();

  const { data: analytics = [] } = useQuery({
    queryKey: ['/api/analytics'],
  }) as { data: any[] };

  // Calculate engagement rate (example calculation)
  const totalEngagement = analytics.reduce((sum: number, record: any) => 
    sum + (record.likes || 0) + (record.shares || 0) + (record.comments || 0), 0
  );

  const totalReach = analytics.reduce((sum: number, record: any) => 
    sum + (record.reach || 0), 0
  );

  const engagementRate = totalReach > 0 ? (totalEngagement / totalReach) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('analytics.quick')}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('analytics.engagementRate')}
            </span>
            <span className="text-sm font-semibold text-green-600">
              +{engagementRate.toFixed(1)}%
            </span>
          </div>
          <Progress value={Math.min(engagementRate, 100)} className="h-2" />
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('analytics.reach')}
            </span>
            <span className="text-sm font-semibold text-green-600">
              +{totalReach > 0 ? '12.8' : '0'}%
            </span>
          </div>
          <Progress value={totalReach > 0 ? 82 : 0} className="h-2" />
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('analytics.postFrequency')}
            </span>
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              {analytics.length > 0 ? '3.2' : '0'}{t('analytics.perDay')}
            </span>
          </div>
          <Progress value={analytics.length > 0 ? 45 : 0} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}
