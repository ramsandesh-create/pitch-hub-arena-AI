# PitchHub - Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    PITCHHUB FRONTEND                         │
│              React + Vite + Tailwind CSS                     │
└─────────────────────────────────────────────────────────────┘
         │
         ├─→ User Browser (React App)
         │   └─→ DOM Rendering
         │
         └─→ [Future] Backend API
             ├─→ Authentication Service
             ├─→ Pitch Service
             ├─→ Investment Service
             ├─→ Notification Service
             └─→ Database
```

## Component Tree

```
App (Root)
│
├── Navigation (Header/Nav)
│   └── User Menu Dropdown
│
├── Pages (Route-based rendering)
│   │
│   ├── LandingPage
│   │   ├── Hero Section
│   │   ├── Features Grid
│   │   ├── Stats Section
│   │   └── Login Modal
│   │       ├── Role Selector
│   │       ├── Form Inputs
│   │       └── Demo Login Button
│   │
│   ├── Dashboard
│   │   ├── Welcome Section
│   │   ├── Tabs Navigation
│   │   │   ├── Overview Tab
│   │   │   │   └── StatCard (x4)
│   │   │   ├── Activity Tab
│   │   │   │   └── PitchCard (x3)
│   │   │   └── Matches Tab
│   │   │       └── InvestorCard or PitchCard Grid
│   │   └── CTA Section
│   │
│   ├── PitchBrowser
│   │   ├── Header Section
│   │   ├── Filter Section
│   │   │   ├── Search Input
│   │   │   └── Select Dropdowns (x3)
│   │   ├── Results Counter
│   │   ├── Empty State
│   │   └── PitchCard Grid
│   │       └── PitchCard (x6) [memoized]
│   │
│   ├── PitchDetail
│   │   ├── Back Button
│   │   ├── Hero Section
│   │   ├── Founder Info Card
│   │   ├── Funding Card
│   │   ├── Tabs Navigation
│   │   │   ├── Overview Tab
│   │   │   ├── Details Tab
│   │   │   ├── Feedback Tab
│   │   │   └── Team Tab
│   │   ├── Action Buttons
│   │   └── Investment Dialog
│   │       ├── Amount Input
│   │       ├── Amount Preview
│   │       └── Confirm/Cancel
│   │
│   ├── ProfilePage
│   │   ├── Back Button
│   │   ├── Profile Header
│   │   │   ├── Avatar
│   │   │   └── User Info
│   │   ├── Profile Editor (conditional)
│   │   │   ├── Name Input
│   │   │   ├── Email Input
│   │   │   ├── Bio Textarea
│   │   │   ├── Company Input
│   │   │   ├── Expertise Input
│   │   │   └── Save Buttons
│   │   ├── Profile View
│   │   │   ├── Bio Card
│   │   │   ├── Company Card
│   │   │   ├── Expertise Badges
│   │   │   └── Stats Grid
│   │   │       └── StatItem (x6)
│   │   └── Role-specific Stats
│   │
│   └── NotificationsPage
│       ├── Header Section
│       ├── Filter Buttons
│       ├── Mark All as Read
│       ├── Notifications List
│       │   └── NotificationItem
│       │       ├── Icon
│       │       ├── Content
│       │       ├── Timestamp
│       │       └── Actions
│       └── Preferences Section
│           └── ToggleOption (x4)
│
└── Utils & Data
    ├── mockData.ts
    │   ├── Pitch[]
    │   ├── Investor[]
    │   ├── Notification[]
    │   └── Feedback[]
    └── Types & Interfaces
```

## Data Flow Diagram

### Authentication Flow

```
┌──────────────────┐
│  Landing Page    │
│  (No Auth)       │
└────────┬─────────┘
         │
         ├─→ Enter Credentials
         │
         ├─→ Click "Sign In"
         │
         └─→ [In Future: API Call]
                   │
            ┌──────▼──────────┐
            │  Auth Success   │
            │  Store User     │
            │  Set Role       │
            └──────┬──────────┘
                   │
         ┌─────────▼──────────┐
         │    Dashboard       │
         │   (Authenticated)  │
         └───────────────────┘
```

### Pitch Discovery Flow

```
┌──────────────────┐
│  Browse Pitches  │
└────────┬─────────┘
         │
    ┌────┴────────────────────────┐
    │                             │
    ├─→ Search (Real-time)       │
    │   └─→ Filter Title/Desc    │
    │                             │
    ├─→ Filter by Category       │
    │   └─→ Filter Stage         │
    │                             │
    ├─→ Sort Results             │
    │   └─→ useMemo (Optimized)  │
    │                             │
    └─→ Display Filtered Results │
        └─→ PitchCard Grid       │
            │                    │
            ├─→ Click Card      │
            │   └─→ Pitch Detail │
            │       ├─→ View Info│
            │       └─→ Invest   │
            │                    │
            └─→ Action: Invest   │
                └─→ Express      │
                    Interest     │
```

### Investment Flow

```
┌──────────────────────┐
│ Pitch Detail View    │
│ (Investor Role)      │
└────────┬─────────────┘
         │
    ┌────▼────────────────────┐
    │                         │
    ├─→ View Pitch Details   │
    │   ├─→ Problem/Solution │
    │   ├─→ Funding Progress │
    │   └─→ Team Info        │
    │                        │
    ├─→ View Feedback       │
    │   └─→ Ratings         │
    │                        │
    ├─→ Click "Express      │
    │   Interest"            │
    │   └─→ Modal Opens      │
    │                        │
    ├─→ Enter Amount        │
    │   └─→ Validate Input   │
    │                        │
    └─→ Click "Confirm"     │
        └─→ [Future: API]   │
            └─→ Success     │
```

### State Management Flow

```
┌─────────────────────────────────┐
│         App.tsx (Root)          │
│                                 │
│  useState:                      │
│  • currentPage: Page            │
│  • userRole: UserRole           │
│  • currentUser: User | null     │
│  • selectedPitchId: string | null│
└────────┬────────────────────────┘
         │
    ┌────┴────────────────────────────┐
    │                                 │
    ├─→ handleNavigate()             │
    │   └─→ Updates currentPage      │
    │       └─→ Props to Pages       │
    │                                │
    ├─→ handleLogin()                │
    │   └─→ Updates userRole         │
    │   └─→ Updates currentUser      │
    │       └─→ Sets currentPage     │
    │                                │
    └─→ handleLogout()              │
        └─→ Resets State             │
            └─→ Back to Landing      │
```

## Routing Structure

```
Routes (Page-based)
│
├── "/" → Landing (LandingPage)
│   └── Path: {currentPage === 'landing'}
│   └── Auth: Not required
│   └── Actions: Login
│
├── "/dashboard" → Dashboard (Dashboard)
│   └── Path: {currentPage === 'dashboard'}
│   └── Auth: Required
│   └── Actions: View stats, navigate
│
├── "/browse-pitches" → Browser (PitchBrowser)
│   └── Path: {currentPage === 'browse-pitches'}
│   └── Auth: Required
│   └── Actions: Search, filter, select pitch
│
├── "/pitch/:id" → Detail (PitchDetail)
│   └── Path: {currentPage === 'pitch-detail'}
│   └── Auth: Required
│   └── Param: selectedPitchId
│   └── Actions: View, invest, send message
│
├── "/profile" → Profile (ProfilePage)
│   └── Path: {currentPage === 'profile'}
│   └── Auth: Required
│   └── Actions: View, edit profile
│
└── "/notifications" → Notifications (NotificationsPage)
    └── Path: {currentPage === 'notifications'}
    └── Auth: Required
    └── Actions: View, filter, manage notifications
```

## Data Model Architecture

### Pitch Entity

```
Pitch
├── Identifiers
│   ├── id: string
│   └── founderId: string
│
├── Basic Info
│   ├── title: string
│   ├── description: string
│   ├── category: string
│   └── industry: string
│
├── Founder Info
│   ├── founderName: string
│   └── founderImage?: string
│
├── Funding
│   ├── fundingGoal: number
│   ├── currentFunding: number
│   └── stage: 'idea' | 'mvp' | 'growth'
│
├── Market
│   ├── targetMarket: string
│   └── marketSize: string
│
├── Details
│   ├── problem: string
│   ├── solution: string
│   └── teamSize: number
│
├── Metadata
│   ├── createdAt: string
│   └── status: 'active' | 'closed' | 'funded'
│
└── Optional
    ├── videoUrl?: string
    └── pitchDeck?: string
```

### User Entity (Runtime)

```
CurrentUser
├── id: string
├── name: string
├── email: string
├── role: 'founder' | 'investor'
└── avatar?: string
```

### Investor Entity

```
Investor
├── id: string
├── name: string
├── email: string
├── focusAreas: string[]
├── fundingRange: [number, number]
├── totalInvested: number
├── successfulInvestments: number
└── image?: string
```

### Notification Entity

```
Notification
├── id: string
├── userId: string
├── type: 'message' | 'match' | 'feedback' | 'nda' | 'investment'
├── title: string
├── description: string
├── read: boolean
├── createdAt: string
└── actionUrl?: string
```

### Feedback Entity

```
Feedback
├── id: string
├── pitchId: string
├── investorId: string
├── investorName: string
├── rating: number
├── comment: string
├── categories
│   ├── team: number
│   ├── market: number
│   ├── product: number
│   └── traction: number
└── createdAt: string
```

## Performance Optimization Strategy

### Current Optimizations

```
┌─────────────────────────────────┐
│  Performance Techniques          │
└─────────────────────────────────┘
│
├── useMemo
│   └─→ Filters expensive operations
│   └─→ Used in PitchBrowser
│   └─→ Dependencies: [search, filters, sort]
│
├── Component Splitting
│   └─→ Each page is separate component
│   └─→ Reduces bundle per view
│   └─→ Lazy load potential
│
├── Conditional Rendering
│   └─→ Only render visible page
│   └─→ Hidden pages not in DOM
│   └─→ Reduces memory usage
│
├── Tailwind CSS
│   └─→ Utility-first (no unused styles)
│   └─→ PurgeCSS (remove unused)
│   └─→ Small bundle size
│
└── Vite
    └─→ Single file bundle
    └─→ Pre-minified output
    └─→ Fast build process
```

### Recommended Future Optimizations

```
┌──────────────────────────────────┐
│  Future Enhancements             │
└──────────────────────────────────┘
│
├── Code Splitting
│   └─→ React.lazy() for pages
│   └─→ Suspense boundaries
│   └─→ Route-based chunking
│
├── Caching
│   └─→ React Query / SWR
│   └─→ Stale-while-revalidate
│   └─→ Local storage for filters
│
├── Virtual Lists
│   └─→ react-window
│   └─→ For 100+ items
│   └─→ Better scrolling
│
├── Images
│   └─→ WebP format
│   └─→ Responsive sizes
│   └─→ Lazy loading
│
└── Monitoring
    └─→ Web Vitals
    └─→ Error tracking
    └─→ Performance metrics
```

## Integration Points with Backend

### Authentication Service

```
Frontend                      Backend
┌──────────┐              ┌──────────┐
│Login Form│──POST───────→│Auth API  │
│          │  {email,role}│          │
│          │←──200────────│Store User│
│Token     │  {token}     │Generate  │
└──────────┘              │JWT       │
                          └──────────┘
```

### Pitch Fetching

```
Frontend                    Backend
┌────────────────┐     ┌─────────────┐
│PitchBrowser    │─GET→│Pitch API    │
│Filter/Search   │     │Query        │
│                │←────│Database     │
│Display Results │{[]}│Pagination  │
└────────────────┘     └─────────────┘
```

### Investment Flow

```
Frontend                      Backend
┌──────────────┐         ┌───────────┐
│Investment    │-POST-→ │Investment │
│Modal         │{amount}│API        │
│              │        │           │
│Success State │←-200-  │Save to DB │
└──────────────┘        │Send Event │
                        └───────────┘
```

## Technology Stack Diagram

```
┌────────────────────────────────────────┐
│        PitchHub Frontend Stack          │
└────────────────────────────────────────┘
│
├─→ Presentation Layer
│   ├─→ React Components
│   ├─→ TypeScript
│   └─→ Tailwind CSS
│
├─→ State Management
│   ├─→ React Hooks (useState)
│   ├─→ useMemo (optimization)
│   └─→ Props (component comm)
│
├─→ Build & Development
│   ├─→ Vite (bundler)
│   ├─→ TypeScript Compiler
│   ├─→ Tailwind Processor
│   └─→ Vite Single File Plugin
│
├─→ Runtime Environment
│   ├─→ Node.js (dev)
│   ├─→ Modern Browser (prod)
│   └─→ React DOM Renderer
│
└─→ [Future] API Integration
    ├─→ REST Client (fetch/axios)
    ├─→ Authentication (JWT)
    ├─→ WebSocket (notifications)
    └─→ Backend Services
```

## Deployment Architecture

### Current (Single File)

```
Development
    │
    ├─→ npm run build
    │
    └─→ Vite Build Process
        ├─→ Transform JSX/TS
        ├─→ Minify CSS
        ├─→ Inline assets
        └─→ Output: dist/index.html
            │
            └─→ 281KB single file
                ├─→ All JS inlined
                ├─→ All CSS inlined
                ├─→ Ready to deploy
                └─→ Gzip: 76.9KB
```

### Recommended Production Architecture

```
┌──────────────┐
│  GitHub      │
│  Repository  │
└────────┬─────┘
         │
    ┌────▼────────────┐
    │  CI/CD Pipeline │
    │  (GitHub Actions│
    │   or similar)   │
    └────┬────────────┘
         │
    ┌────▼─────────────┐
    │  Build Step      │
    │  npm run build   │
    └────┬─────────────┘
         │
    ┌────▼──────────────┐
    │  Deploy to CDN    │
    │  • Vercel         │
    │  • Netlify        │
    │  • AWS S3         │
    │  • CloudFlare     │
    └────┬──────────────┘
         │
    ┌────▼──────────────┐
    │  Global Delivery  │
    │  • Fast load time │
    │  • Low latency    │
    │  • Auto-scaling   │
    └───────────────────┘
```

---

## Summary

- **Architecture**: Component-based, page-routing, state management
- **Tech Stack**: React 19, TypeScript, Tailwind CSS, Vite
- **Performance**: Single file bundle, optimized filtering, memoized calculations
- **Integration**: Ready for REST API, WebSocket, JWT authentication
- **Scalability**: Component patterns allow easy extension and feature addition
- **Deployment**: Single HTML file ready for any static hosting

This architecture provides a solid foundation for integrating with backend services and scaling the application as needed.
