press the link for live preview

# PitchHub - Startup Pitch Platform

A modern, feature-rich web application connecting startups with investors. Built with React, Vite, and Tailwind CSS.

## 🚀 Features

### For Founders
- **Dashboard**: Overview of pitch performance, notifications, and investor matches
- **Pitch Management**: Create and manage multiple startup pitches
- **Investor Discovery**: Browse and connect with potential investors
- **Performance Tracking**: Monitor views, feedback, and funding progress
- **Feedback System**: Receive and review investor feedback

### For Investors
- **Pitch Discovery**: Browse and filter startup pitches by category, stage, and funding goals
- **Investment Tracking**: Track portfolio companies and investment status
- **Pitch Analysis**: View detailed pitch information, team composition, and financial metrics
- **Quick Investment**: Express investment interest directly from pitch pages
- **Portfolio Management**: Monitor all active investments in one place

### General Features
- **User Authentication**: Demo accounts for quick testing
- **Notifications**: Real-time notifications for matches, feedback, and messages
- **User Profiles**: Complete profile management with expertise and focus areas
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient designs with smooth animations

## 🏗️ Project Structure

```
src/
├── pages/
│   ├── LandingPage.tsx      # Marketing and authentication entry point
│   ├── Dashboard.tsx         # Main dashboard for authenticated users
│   ├── PitchBrowser.tsx      # Browse and filter pitches
│   ├── PitchDetail.tsx       # Detailed pitch information
│   ├── ProfilePage.tsx       # User profile management
│   └── NotificationsPage.tsx # Notification center
├── components/
│   └── Navigation.tsx        # Top navigation bar
├── data/
│   └── mockData.ts          # Sample data and interfaces
├── App.tsx                   # Main application component
├── main.tsx                  # React entry point
└── index.css               # Tailwind CSS imports
```

## 🎯 Usage

### Getting Started

1. **Start the application**: The app loads on the landing page
2. **Sign In**: Click "Sign In" or "I'm a Founder/Investor"
3. **Choose Role**: Select either Founder or Investor
4. **Enter Details**: Fill in name and email (or use Demo Account)

### Quick Demo

The app includes demo accounts for quick testing:

**Founder Demo**:
- Name: Sarah Chen
- Email: sarah@ecotrack.com
- Company: EcoTrack (Carbon tracking AI solution)

**Investor Demo**:
- Name: Victoria Sterling
- Email: victoria@sterlingvc.com
- Organization: Sterling VC

Click "Try Demo Account" to login instantly.

### Navigation

- **Dashboard**: View your overview, recent activity, and matches
- **Browse Pitches**: Search and filter startup pitches
- **Notifications**: Manage notifications and preferences
- **Profile**: View and edit your profile information
- **Logout**: Sign out from the dropdown menu

## 📊 Sample Data

The application includes mock data with:

- **6 Sample Pitches**: From Climate Tech to AgriTech
- **3 Sample Investors**: With different focus areas and funding ranges
- **Multiple Notifications**: Examples of different notification types
- **Detailed Feedback**: Sample investor feedback on pitches

## 🎨 Design Features

- **Gradient Background**: Beautiful purple-to-slate gradient theme
- **Glassmorphism**: Frosted glass effect cards with backdrop blur
- **Interactive Elements**: Smooth transitions and hover effects
- **Responsive Grid**: Flexible layouts that adapt to all screen sizes
- **Status Indicators**: Visual cues for funding progress and pitch status

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS
- **Vite** - Fast build tool
- **React DOM** - Component rendering

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Wide screens (1280px+)

## 🔄 State Management

The application uses React hooks for state management:

- **useState**: Managing page navigation, form data, and user authentication
- **useMemo**: Optimizing filtered pitch lists based on search and filters
- **useCallback**: Event handlers for user interactions

## 🚀 Building and Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎯 Future Enhancements

- Real API integration with backend
- User authentication with JWT tokens
- Direct messaging between founders and investors
- Video pitch uploads
- NDA management system
- Advanced analytics dashboard
- Payment processing for investments
- Email notifications
- Calendar integration for meetings

## 📝 License

This project is ready for integration with a full-stack backend API.

## 🤝 Support

For a complete platform, integrate this frontend with the backend API implementing:
- User authentication and management
- Pitch management and storage
- Real-time notifications
- Investment tracking
- NDA handling
- Feedback system

The API should follow REST principles and be compatible with the interfaces defined in `src/data/mockData.ts`.
