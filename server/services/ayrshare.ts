interface AyrshareConfig {
  apiKey: string;
  profileKey?: string;
}

interface PostRequest {
  post: string;
  platforms: string[];
  mediaUrls?: string[];
  scheduleDate?: string;
  profileKey?: string;
}

interface AyrshareResponse {
  status: string;
  id?: string;
  errors?: any[];
  refId?: string;
}

interface AnalyticsResponse {
  status: string;
  posts?: any[];
  analytics?: any[];
}

export class AyrshareService {
  private baseUrl = 'https://app.ayrshare.com/api';
  
  constructor(private config: AyrshareConfig) {}

  private async makeRequest(endpoint: string, method: 'GET' | 'POST' | 'DELETE' = 'GET', data?: any): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.config.apiKey}`,
    };

    if (this.config.profileKey) {
      headers['Profile-Key'] = this.config.profileKey;
    }

    const options: RequestInit = {
      method,
      headers,
    };

    if (data && method === 'POST') {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${result.message || response.statusText}`);
      }
      
      return result;
    } catch (error) {
      console.error('Ayrshare API request failed:', error);
      throw error;
    }
  }

  async createPost(postData: PostRequest): Promise<AyrshareResponse> {
    const payload: any = {
      post: postData.post,
      platforms: postData.platforms,
    };

    if (postData.mediaUrls && postData.mediaUrls.length > 0) {
      payload.mediaUrls = postData.mediaUrls;
    }

    if (postData.scheduleDate) {
      payload.scheduleDate = postData.scheduleDate;
    }

    if (postData.profileKey) {
      payload.profileKey = postData.profileKey;
    }

    return await this.makeRequest('/post', 'POST', payload);
  }

  async deletePost(postId: string): Promise<AyrshareResponse> {
    return await this.makeRequest(`/delete/${postId}`, 'DELETE');
  }

  async getPost(postId: string): Promise<any> {
    return await this.makeRequest(`/post/${postId}`);
  }

  async getHistory(platform?: string): Promise<any> {
    const endpoint = platform ? `/history?platform=${platform}` : '/history';
    return await this.makeRequest(endpoint);
  }

  async getAnalytics(postId?: string, platforms?: string[]): Promise<AnalyticsResponse> {
    let endpoint = '/analytics';
    const params = new URLSearchParams();
    
    if (postId) {
      params.append('id', postId);
    }
    
    if (platforms && platforms.length > 0) {
      params.append('platforms', platforms.join(','));
    }
    
    if (params.toString()) {
      endpoint += `?${params.toString()}`;
    }
    
    return await this.makeRequest(endpoint);
  }

  async getUser(): Promise<any> {
    return await this.makeRequest('/user');
  }

  async getProfiles(): Promise<any> {
    return await this.makeRequest('/profiles');
  }

  // Utility method to validate platforms
  static getSupportedPlatforms(): string[] {
    return [
      'facebook',
      'twitter', 
      'instagram',
      'linkedin',
      'tiktok',
      'youtube',
      'pinterest',
      'reddit',
      'telegram',
      'snapchat',
      'threads',
      'bluesky'
    ];
  }

  static validatePlatforms(platforms: string[]): boolean {
    const supported = AyrshareService.getSupportedPlatforms();
    return platforms.every(platform => supported.includes(platform.toLowerCase()));
  }
}

export function createAyrshareService(apiKey: string, profileKey?: string): AyrshareService {
  return new AyrshareService({ apiKey, profileKey });
}
