# Master Prompt สำหรับการสร้างเว็บไซต์ระบบการจัดการ Content ด้วย Ayrshare APIs และ Replit

## คำสั่งหลัก (Master Prompt)

สร้างเว็บไซต์ระบบการจัดการ Content ที่ทันสมัยและมีประสิทธิภาพ โดยใช้ Ayrshare APIs สำหรับการจัดการโซเชียลมีเดีย และ Replit เป็นแพลตฟอร์มการพัฒนา

### ข้อกำหนดหลัก:

1. **Frontend**: สร้าง React application ที่มี responsive design และ modern UI/UX
2. **Backend**: พัฒนา Flask API server สำหรับการจัดการข้อมูลและเชื่อมต่อกับ Ayrshare
3. **Database**: ใช้ SQLite หรือ PostgreSQL สำหรับเก็บข้อมูล content และ user management
4. **Authentication**: ระบบ login/logout และ user management
5. **Social Media Integration**: เชื่อมต่อกับ Ayrshare APIs สำหรับการโพสต์และจัดการโซเชียลมีเดีย

### คุณสมบัติที่ต้องการ:

#### 1. Dashboard หลัก
- แสดงสถิติการโพสต์และ engagement
- ปฏิทินสำหรับ scheduled posts
- Quick actions สำหรับการสร้าง content ใหม่

#### 2. Content Management
- สร้าง, แก้ไข, และลบ content
- Media library สำหรับจัดการรูปภาพและวิดีโอ
- Content preview และ editing tools
- Drag-and-drop interface สำหรับการจัดการไฟล์

#### 3. Social Media Integration
- เชื่อมต่อกับ multiple social platforms ผ่าน Ayrshare
- Schedule posts สำหรับเวลาที่กำหนด
- Bulk posting ไปยังหลายแพลตฟอร์ม
- Analytics และ performance tracking

#### 4. User Management
- Multi-user support
- Role-based permissions (Admin, Editor, Viewer)
- User activity logs

#### 5. Settings และ Configuration
- API key management สำหรับ Ayrshare
- Social media account connections
- Notification settings
- Backup และ export features

### เทคโนโลยีที่ใช้:

#### Frontend (React):
```javascript
// ใช้ libraries เหล่านี้:
- React 18+
- React Router สำหรับ navigation
- Axios สำหรับ API calls
- Material-UI หรือ Tailwind CSS สำหรับ styling
- React Hook Form สำหรับ form management
- React Query สำหรับ data fetching
- Chart.js หรือ Recharts สำหรับ analytics
```

#### Backend (Flask):
```python
# ใช้ libraries เหล่านี้:
- Flask
- Flask-SQLAlchemy สำหรับ database ORM
- Flask-JWT-Extended สำหรับ authentication
- Flask-CORS สำหรับ cross-origin requests
- Requests สำหรับ Ayrshare API calls
- APScheduler สำหรับ scheduled tasks
- Marshmallow สำหรับ serialization
```

### โครงสร้างโปรเจค:

```
content-management-system/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard/
│   │   │   ├── ContentManager/
│   │   │   ├── SocialMedia/
│   │   │   ├── UserManagement/
│   │   │   └── Settings/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   ├── public/
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── migrations/
│   ├── config.py
│   └── requirements.txt
└── README.md
```

### Ayrshare API Integration:

#### การตั้งค่า API:
```python
import requests

class AyrshareAPI:
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = "https://api.ayrshare.com/api"
        self.headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
    
    def post_content(self, content_data):
        """โพสต์ content ไปยัง social media platforms"""
        endpoint = f"{self.base_url}/post"
        return requests.post(endpoint, json=content_data, headers=self.headers)
    
    def get_analytics(self, post_id):
        """ดึงข้อมูล analytics ของ post"""
        endpoint = f"{self.base_url}/analytics/post/{post_id}"
        return requests.get(endpoint, headers=self.headers)
    
    def schedule_post(self, content_data, schedule_time):
        """กำหนดเวลาโพสต์"""
        content_data["scheduleDate"] = schedule_time
        return self.post_content(content_data)
```

### Database Schema:

```sql
-- Users table
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'editor',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Content table
CREATE TABLE content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(200) NOT NULL,
    body TEXT,
    media_urls TEXT, -- JSON array of media URLs
    platforms TEXT, -- JSON array of target platforms
    status VARCHAR(20) DEFAULT 'draft',
    scheduled_time TIMESTAMP,
    created_by INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users (id)
);

-- Social media posts table
CREATE TABLE social_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content_id INTEGER,
    platform VARCHAR(50),
    post_id VARCHAR(100), -- ID from social platform
    status VARCHAR(20),
    posted_at TIMESTAMP,
    FOREIGN KEY (content_id) REFERENCES content (id)
);

-- Analytics table
CREATE TABLE analytics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    social_post_id INTEGER,
    likes INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    reach INTEGER DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (social_post_id) REFERENCES social_posts (id)
);
```

### การใช้งานใน Replit:

1. **สร้างโปรเจคใหม่**: เลือก "Flask" template
2. **ติดตั้ง dependencies**: ใช้ `pip install` สำหรับ Python packages และ `npm install` สำหรับ React
3. **ตั้งค่า environment variables**: เพิ่ม AYRSHARE_API_KEY ใน Secrets
4. **พัฒนาและทดสอบ**: ใช้ Replit's built-in preview สำหรับการทดสอบ
5. **Deploy**: ใช้ Replit's deployment feature สำหรับการ publish

### Security Considerations:

- ใช้ HTTPS สำหรับการสื่อสาร
- Validate และ sanitize user inputs
- ใช้ JWT tokens สำหรับ authentication
- เก็บ API keys ใน environment variables
- Implement rate limiting
- Regular security updates

### Performance Optimization:

- ใช้ caching สำหรับ frequently accessed data
- Optimize database queries
- Implement pagination สำหรับ large datasets
- Use CDN สำหรับ static assets
- Minimize API calls ไปยัง Ayrshare

### Testing Strategy:

- Unit tests สำหรับ backend functions
- Integration tests สำหรับ API endpoints
- Frontend component testing
- End-to-end testing สำหรับ critical user flows
- API testing สำหรับ Ayrshare integration

เริ่มต้นด้วยการสร้าง basic structure และค่อยๆ เพิ่มฟีเจอร์ทีละส่วน โดยให้ความสำคัญกับ user experience และ performance ตลอดกระบวนการพัฒนา

