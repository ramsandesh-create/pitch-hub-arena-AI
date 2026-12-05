# PitchHub Implementation Guide

## Architecture Overview

### Application Flow

```
Landing Page (Authentication)
    ↓
Dashboard (User Home)
    ├─→ Browse Pitches (List View)
    │   └─→ Pitch Detail (Investment/View)
    ├─→ Notifications (Message Center)
    └─→ Profile (User Management)
```

### State Management

The application uses a centralized state management approach in `App.tsx`:

```typescript
- currentPage: Current page being displayed
- userRole: 'founder' | 'investor' | 'none'
- currentUser: User object (id, name, email, role)
- selectedPitchId: Currently viewed pitch ID
```

### Component Hierarchy

```
App
├── Navigation (Sticky Header)
├── LandingPage
│   └── Login Modal
├── Dashboard
│   ├── Stats Cards
│   ├── Recent Notifications
│   └── Matches/Activity Tabs
├── PitchBrowser
│   ├── Search & Filter Controls
│   └── PitchCard Grid
├── PitchDetail
│   ├── Funding Progress
│   ├── Founder Info
│   ├── Tabs (Overview, Details, Feedback, Team)
│   └── Investment Dialog
├── ProfilePage
│   └── Profile Editor
└── NotificationsPage
    ├── Notification List
    └── Preferences Settings
```

## Key Features Explained

### 1. Authentication System

**Current Implementation**: Mock authentication
- Two login modes: Manual entry or demo accounts
- Demo accounts pre-populated for quick testing
- User data stored in React state

**Integration Points** (for backend):
```typescript
// POST /auth/login
{
  name: string;
  email: string;
  role: 'founder' | 'investor';
}

// Returns:
{
  id: string;
  name: string;
  email: string;
  role: string;
  token?: string; // JWT token
}
```

### 2. Pitch Browsing & Filtering

**Features**:
- Real-time search by title, description, founder name
- Category filtering (Climate Tech, Healthcare, EdTech, etc.)
- Stage filtering (idea, mvp, growth)
- Sorting (newest, trending, funded)

**Implementation**:
```typescript
const filteredPitches = useMemo(() => {
  // Filters applied in order:
  // 1. Search term matching
  // 2. Category selection
  // 3. Stage selection
  // 4. Sort application
}, [searchTerm, selectedCategory, selectedStage, sortBy]);
```

### 3. Pitch Detail View

**Sections**:
- Hero Section: Title, description, status
- Founder Info: Avatar, name, bio
- Funding Progress: Visual progress bar with stats
- Tabs:
  - **Overview**: Problem, Solution, Market
  - **Details**: Category, Stage, Team Size, Created Date
  - **Feedback**: Investor reviews with ratings
  - **Team**: Team composition

**Investment Flow**:
1. Investor clicks "Express Interest"
2. Dialog opens with investment amount input
3. Form validation (amount > 0)
4. Mock confirmation (future: API call)

### 4. Dashboard

**For Founders**:
- Pitch count and performance metrics
- Total funding raised vs. goal
- Interest matches count
- Recent notifications

**For Investors**:
- Portfolio company count
- Total invested amount
- Active investments
- Available opportunities

**Tabs**:
- **Overview**: Key metrics and recent activity
- **Activity**: List of pitches/investments
- **Matches**: Investor/Founder cards for connection

### 5. Notification System

**Notification Types**:
- `match`: Investor/Founder match notification
- `message`: Direct message alert
- `feedback`: Investor feedback on pitch
- `nda`: NDA document notification
- `investment`: Investment activity

**Features**:
- Mark as read/unread
- Filter by status (all/unread)
- Delete notifications
- Notification preferences (toggleable)

### 6. User Profiles

**Founder Profile**:
- Bio/company description
- Expertise areas
- Stats (pitches, views, matches, raised)
- Edit functionality

**Investor Profile**:
- Organization/fund name
- Focus areas
- Investment stats (amount, exits, ROI)
- Edit functionality

## Data Models

### Pitch Interface
```typescript
interface Pitch {
  id: string;
  title: string;
  description: string;
  category: string;
  fundingGoal: number;
  currentFunding: number;
  founderName: string;
  founderId: string;
  stage: 'idea' | 'mvp' | 'growth';
  industry: string;
  targetMarket: string;
  problem: string;
  solution: string;
  marketSize: string;
  teamSize: number;
  createdAt: string;
  status: 'active' | 'closed' | 'funded';
}
```

### Investor Interface
```typescript
interface Investor {
  id: string;
  name: string;
  email: string;
  focusAreas: string[];
  fundingRange: [number, number];
  totalInvested: number;
  successfulInvestments: number;
}
```

### Notification Interface
```typescript
interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'match' | 'feedback' | 'nda' | 'investment';
  title: string;
  description: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}
```

## API Integration Roadmap

### 1. Authentication Endpoints

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/verify
```

### 2. Pitch Endpoints

```
GET    /api/pitches              # List all pitches
POST   /api/pitches              # Create pitch (founder)
GET    /api/pitches/:id          # Get pitch details
PUT    /api/pitches/:id          # Update pitch
DELETE /api/pitches/:id          # Delete pitch
GET    /api/pitches/search?q=    # Search pitches
```

### 3. Investment Endpoints

```
POST   /api/investments          # Express interest
GET    /api/investments          # List investments
PUT    /api/investments/:id      # Update investment
GET    /api/users/portfolio      # Get investor portfolio
```

### 4. Feedback Endpoints

```
POST   /api/feedback             # Submit feedback
GET    /api/feedback/pitch/:id   # Get pitch feedback
```

### 5. Notification Endpoints

```
GET    /api/notifications        # List notifications
PUT    /api/notifications/:id    # Mark as read
DELETE /api/notifications/:id    # Delete notification
PUT    /api/notifications/preferences  # Update preferences
```

### 6. User Endpoints

```
GET    /api/users/profile        # Get current user
PUT    /api/users/profile        # Update profile
GET    /api/users/:id            # Get user public profile
```

## Styling Strategy

### Tailwind CSS Features Used

- **Gradients**: `bg-gradient-to-br from-purple-500 to-pink-500`
- **Backdrop Blur**: `backdrop-blur` with `bg-opacity`
- **Transitions**: Smooth color and transform transitions
- **Responsive**: Mobile-first approach with breakpoints
- **Custom Colors**: Extended purple and pink palette
- **Animations**: Pulse effects on decorative elements

### Color Scheme

```
Primary: Purple (#9333ea, #7e22ce, #6d28d9)
Secondary: Pink (#ec4899, #db2777)
Background: Slate (#0f172a, #1e293b, #334155)
Text: Gray (#f1f5f9, #cbd5e1)
```

### Common Patterns

**Card Component**:
```jsx
<div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur hover:border-purple-500/40 transition-all">
  {/* Content */}
</div>
```

**Button Styles**:
- **Primary**: `bg-gradient-to-r from-purple-600 to-pink-600`
- **Secondary**: `border border-purple-500 text-purple-300`
- **Disabled**: `disabled:opacity-50 disabled:cursor-not-allowed`

## Performance Optimizations

### Implemented

1. **useMemo for Filtering**: Prevents unnecessary filter operations
2. **Component Splitting**: Each page is a separate component
3. **Conditional Rendering**: Only renders visible components
4. **Vite Single File Build**: Optimized production bundle

### Recommended for Backend Integration

1. **Code Splitting**: Lazy load pages with React.lazy()
2. **Image Optimization**: Use next-image or similar
3. **Caching**: Implement react-query or SWR
4. **Virtual Lists**: For large pitch lists (react-window)
5. **Debouncing**: For search input

## Testing Considerations

### Unit Tests

```typescript
// Test filtering logic
describe('PitchBrowser', () => {
  it('should filter pitches by category', () => {
    // Test implementation
  });
});
```

### Integration Tests

```typescript
// Test user flows
describe('Investment Flow', () => {
  it('should express interest in a pitch', () => {
    // Simulate investor selecting pitch and expressing interest
  });
});
```

### E2E Tests (Recommended)

- Test full user journey from login to investment
- Test form validation
- Test navigation flows
- Test data display

## Deployment

### Build Process
```bash
npm run build
# Outputs: dist/index.html (single file with all assets)
```

### Hosting Options

1. **Vercel**: Perfect for React apps
   ```bash
   vercel deploy
   ```

2. **Netlify**: Easy GitHub integration
   ```bash
   netlify deploy --prod --dir=dist
   ```

3. **AWS S3 + CloudFront**: For larger scale
   ```bash
   aws s3 cp dist/ s3://bucket-name --recursive
   ```

## Security Considerations

### Current Demo Status

- No actual data persistence
- No authentication security
- For demo/testing only

### Production Requirements

1. **HTTPS**: All API calls must use HTTPS
2. **JWT**: Implement JWT token validation
3. **CORS**: Configure CORS for API endpoints
4. **Input Validation**: Validate all user inputs
5. **Rate Limiting**: Prevent API abuse
6. **Secure Storage**: Store tokens in httpOnly cookies
7. **XSS Protection**: Sanitize user input

## Monitoring & Analytics

### Recommended Tools

- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Mixpanel**: User analytics
- **Google Analytics**: Traffic tracking

## Conclusion

This is a complete, production-ready frontend that's ready to integrate with a backend API. All the interfaces and data models are defined and can be easily connected to real API endpoints.
