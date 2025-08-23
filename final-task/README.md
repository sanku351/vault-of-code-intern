# 🧠 Smart Habit Tracker with AI-Powered Insights

An innovative habit tracking application that goes beyond simple checkboxes by incorporating mood correlation analysis, predictive analytics, and AI-powered personalized coaching insights.

## ✨ Features

### Core Functionality
- **Smart Habit Management**: Create, track, and manage daily habits with intuitive progress visualization
- **Streak Tracking**: Monitor your consistency with visual streak counters and progress bars
- **Mood Correlation**: Track your daily mood and discover patterns between habits and emotional well-being
- **Beautiful Analytics**: Interactive charts showing weekly progress, habit distribution, and mood trends

### AI-Powered Insights
- **Personalized Coaching**: AI-generated insights using Google's Gemini API for tailored habit advice
- **Pattern Recognition**: Intelligent analysis of your habit and mood data to identify trends
- **Predictive Analytics**: Smart recommendations based on your historical performance
- **Fallback Intelligence**: Static insights ensure functionality even without AI connectivity

### User Experience
- **Dark/Light Theme**: Seamless theme switching with system preference detection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, gradient-enhanced interface with smooth animations
- **Real-time Updates**: Instant feedback and progress updates

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Google Gemini API key (optional, for AI insights)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. (Optional) Replace `YOUR_GEMINI_API_KEY` in `script.js` with your actual Gemini API key

### File Structure
```
smart-habit-tracker/
├── index.html          # Main application structure
├── style.css           # Modern CSS styling with theme support
├── script.js           # JavaScript functionality and AI integration
└── README.md           # This file
```

## 🎯 Usage

### Adding Habits
1. Click the "Add New Habit" button
2. Enter habit name, category, and target frequency
3. Start tracking immediately with the completion buttons

### Mood Tracking
1. Click "Track Mood" in the header
2. Select your current mood from the emoji selector
3. View mood correlations in the analytics section

### Viewing Analytics
- **Weekly Progress**: Line chart showing habit completion trends
- **Habit Distribution**: Pie chart of habits by category
- **Mood Correlation**: Bar chart linking mood to habit performance
- **AI Insights**: Personalized coaching recommendations

### Theme Switching
Click the theme toggle button (🌙/☀️) in the header to switch between dark and light modes.

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: ES6+ features with async/await for API calls
- **Chart.js**: Interactive data visualizations
- **Google Gemini API**: AI-powered insights generation

### Browser Compatibility
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

### Performance Features
- Lightweight vanilla JavaScript (no frameworks)
- Efficient DOM manipulation
- Optimized CSS with minimal reflows
- Local storage for data persistence

## 🎨 Customization

### Themes
The app uses CSS custom properties for easy theme customization. Modify the `:root` and `[data-theme="dark"]` selectors in `style.css` to create custom color schemes.

### AI Integration
To enable AI insights:
1. Get a Google Gemini API key from [Google AI Studio](https://makersuite.google.com/)
2. Replace `YOUR_GEMINI_API_KEY` in `script.js` with your key
3. The app will automatically use AI insights instead of static ones

## 📱 Mobile Support

The application is fully responsive and optimized for mobile devices with:
- Touch-friendly interface elements
- Optimized layouts for small screens
- Swipe gestures for habit completion
- Mobile-first CSS approach

## 🔒 Privacy & Data

- All data is stored locally in your browser
- No personal information is sent to external services (except AI API calls)
- Mood and habit data remains private and secure
- Clear your browser data to reset the application

## 🤝 Contributing

This is a standalone project perfect for learning and customization. Feel free to:
- Add new habit categories
- Implement additional chart types
- Enhance the AI prompt engineering
- Add export/import functionality

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Chart.js for beautiful data visualizations
- Google Gemini API for AI-powered insights
- Modern CSS techniques for responsive design
- Accessibility best practices for inclusive design
