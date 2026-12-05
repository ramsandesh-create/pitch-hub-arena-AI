# PitchHub - Quick Start Guide

Welcome to PitchHub! This guide will help you get up and running with the application in minutes.

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open your browser to http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output will be in dist/index.html
```

## 🎯 First Steps

### 1. **View the Landing Page**
The app starts at the landing page showing PitchHub's features. You can:
- Read about the platform
- Browse key statistics
- Sign in with custom credentials
- Try a demo account

### 2. **Try a Demo Account**

**Option A: Founder Account**
- Click "I'm a Founder" or "Sign In"
- Click "Try Demo Account"
- Automatically logged in as Sarah Chen
- See your EcoTrack pitch dashboard

**Option B: Investor Account**
- Click "I'm an Investor" or "Sign In"
- Click "Try Demo Account"
- Automatically logged in as Victoria Sterling
- See available pitches to invest in

### 3. **Manual Login**
- Click "Sign In"
- Select your role (Founder or Investor)
- Enter your name and email
- Click "Sign In"

## 📱 Exploring the App

### As a Founder

#### Dashboard Tab
```
✓ View your pitch performance
✓ See investor interest count
✓ Check recent notifications
✓ Monitor funding progress
✓ View investor matches
```

**Try This:**
1. Go to Dashboard
2. Check the "Overview" tab for stats
3. Click "Activity" tab to see your pitches
4. Click "Matches" to see interested investors

#### Browse Pitches Tab
```
✓ Search pitches by keywords
✓ Filter by category or stage
✓ Sort by newest or trending
✓ View pitch details
```

**Try This:**
1. Go to Browse Pitches
2. Search for "AI" or "Climate"
3. Filter by "MVP" stage
4. Click a pitch to see full details

#### Notifications
```
✓ View all notifications
✓ Filter by read/unread
✓ Mark notifications as read
✓ Manage notification preferences
```

**Try This:**
1. Go to Notifications
2. See 3 sample notifications
3. Click "Mark as read" on one
4. Filter to "Unread" view

#### Profile
```
✓ View your profile information
✓ Edit bio and expertise
✓ See founder statistics
✓ Update your details
```

**Try This:**
1. Go to Profile
2. Click "Edit Profile"
3. Change bio or expertise
4. Click "Save Changes"

### As an Investor

#### Dashboard Tab
```
✓ View portfolio statistics
✓ See investment count
✓ Monitor total capital deployed
✓ Check recent activity
✓ View startup matches
```

**Try This:**
1. Go to Dashboard
2. Review portfolio metrics
3. Check available opportunities
4. Browse interesting startups

#### Browse Pitches Tab
```
✓ Search pitches across all startups
✓ Filter by funding goal range
✓ Filter by industry/category
✓ View pitch quality metrics
✓ Express investment interest
```

**Try This:**
1. Go to Browse Pitches
2. Filter by "Climate Tech" category
3. Sort by "Most Funded"
4. Click on a pitch (e.g., "EcoTrack")
5. Click "💰 Express Interest"
6. Enter investment amount (e.g., $50000)
7. Click "Confirm"

#### Pitch Detail (Investor View)
```
✓ View complete pitch information
✓ See founder background
✓ Review funding progress
✓ Read investor feedback
✓ Express investment interest
✓ Send messages to founder
```

**Try This:**
1. From Browse Pitches, click any pitch
2. Review all tabs: Overview, Details, Feedback, Team
3. Check feedback ratings from other investors
4. Click "Express Interest" to invest

#### Notifications & Profile
Same as Founder view - manage your interactions and preferences.

## 🎨 UI Features to Explore

### Interactive Elements

**Hover Effects**
- Pitch cards change appearance on hover
- Buttons show shadow/color changes
- Navigation items highlight on interaction

**Responsive Design**
- Resize your browser to see mobile/tablet layouts
- Grid layouts adapt automatically
- Mobile menu (hidden on desktop)

**Filters & Search**
- Real-time search as you type
- Multiple filter combinations
- Sort by different criteria
- Results update instantly

**Notifications**
- Color-coded by type (match, feedback, etc.)
- Mark individual or all as read
- Delete notifications
- Notification preferences toggle

## 📊 Sample Data Overview

### 6 Sample Pitches
1. **EcoTrack** - AI Carbon Footprint Tracker (Climate Tech)
2. **MediVoice** - Voice-Controlled Medical Records (Healthcare)
3. **SnapLearn** - Visual Learning with AR (EdTech)
4. **SupplySync** - AI Logistics Optimizer (Logistics)
5. **CyberShield Pro** - Enterprise Security (Cybersecurity)
6. **FarmTech Pro** - Precision Agriculture (AgriTech)

### 3 Sample Investors
1. **Victoria Sterling** - Focuses on Climate, EdTech, Healthcare
2. **Marcus Johnson** - Focuses on Logistics, Security, FinTech
3. **Lisa Chen** - Focuses on AI, Healthcare Tech, AgriTech

### Sample Notifications
- Investor interest notifications
- Feedback received alerts
- NDA pending notifications

### Sample Feedback
- Multi-rating system (Team, Market, Product, Traction)
- Detailed comments from investors
- Star ratings

## 🔑 Key Pages

### Landing Page (`/`)
- **URL**: Entry point
- **Auth Status**: Not logged in
- **Features**: Sign up, demo login

### Dashboard (`/dashboard`)
- **URL**: After login
- **Auth Status**: Logged in
- **Features**: Overview, Activity, Matches tabs

### Browse Pitches (`/browse-pitches`)
- **URL**: Main discovery page
- **Auth Status**: Logged in
- **Features**: Search, filter, sort, pitch cards

### Pitch Detail (`/pitch-detail/:id`)
- **URL**: Individual pitch view
- **Auth Status**: Logged in
- **Features**: Full pitch info, feedback, investment

### Profile (`/profile`)
- **URL**: User profile page
- **Auth Status**: Logged in
- **Features**: View/edit profile, statistics

### Notifications (`/notifications`)
- **URL**: Notification center
- **Auth Status**: Logged in
- **Features**: Notification list, preferences

## 💡 Tips & Tricks

### Search Effectively
- Search by pitch title: "EcoTrack"
- Search by founder: "Sarah Chen"
- Search by industry: "Climate"

### Use Filters Together
1. Select category: "Climate Tech"
2. Select stage: "Growth"
3. Sort by: "Most Funded"
4. Results show only matching pitches

### Navigate Quickly
- Click logo to go to Dashboard
- Use browser back button
- Click "Mark all as read" for bulk notification actions

### Try Investment Flow
1. Browse Pitches
2. Find interesting pitch
3. Click to view details
4. Click "Express Interest"
5. Enter any amount (mock data)
6. Confirm investment

### Edit Your Profile
1. Go to Profile page
2. Click "Edit Profile"
3. Modify any field
4. Click "Save Changes"
5. Changes appear immediately (not persisted)

## 🐛 Demo Limitations

This is a demonstration build. Note:
- ✅ All UI is fully functional
- ❌ Data is not persisted (resets on refresh)
- ❌ No real backend API calls
- ❌ No real authentication
- ❌ Investment actions are mock only

## 📚 Next Steps

### Integrate with Backend

To connect with a real backend:

1. **Update API Calls**: Replace mock data with API calls
2. **Add Authentication**: Implement JWT tokens
3. **Connect Database**: Store user data, pitches, investments
4. **Enable Persistence**: Save changes to database

See `IMPLEMENTATION.md` for detailed API integration guide.

### Customize for Your Platform

- Update mock data in `src/data/mockData.ts`
- Change colors in Tailwind classes
- Add new pages following the existing pattern
- Modify component structures as needed

## 🎓 Learning Resources

### Inside the Code
- **App.tsx**: Main routing and state management
- **pages/**: Each page is a self-contained component
- **data/mockData.ts**: Sample data and TypeScript interfaces
- **components/Navigation.tsx**: Reusable navigation component

### Development Tools
- Vite for fast development
- TypeScript for type safety
- Tailwind CSS for styling
- React DevTools for debugging

## 📞 Support

### Common Issues

**"Page not loading"**
- Clear browser cache
- Hard refresh (Ctrl+F5)
- Check console for errors

**"Styles look broken"**
- Wait for Vite dev server to fully load
- Refresh page
- Check Tailwind CSS is properly imported

**"Can't log in"**
- Try demo account first
- Enter any name and email
- Check browser console for errors

## 🎉 What's Working

✅ Complete UI with all pages
✅ Page navigation and routing
✅ Search and filtering
✅ Form inputs and validation
✅ Responsive design
✅ Dark theme with gradients
✅ Notification center
✅ Profile management
✅ Investment interest flow
✅ Multiple user roles (Founder/Investor)

## 🚀 Ready for Backend Integration

The frontend is production-ready and waiting for:
- API endpoints implementation
- Database integration
- Real authentication
- Email notifications
- Video storage
- Document handling

Enjoy exploring PitchHub! 🎯
