# 🌱 Smart Farming Mobile Application

A comprehensive mobile application designed to help farmers manage their agricultural operations efficiently. Built with React Native and Expo, this app provides tools for employee management, irrigation control, surveillance, and farm monitoring.

![Smart Farming App Banner](./assets/images/app-banner.png)

## ✨ Features

### 👥 Employee Management
- Track and manage farm employees
- Record attendance and working hours
- Assign tasks and monitor progress
- View employee performance metrics

### 💧 Irrigation Control
- Monitor soil moisture levels
- Schedule automated irrigation
- Track water usage
- Receive alerts for system issues

### 🎥 Surveillance
- Live camera feeds from the farm
- Motion detection alerts
- Historical footage access
- Remote monitoring capabilities

### 📊 Dashboard
- Real-time farm statistics
- Weather integration
- Task overview
- Quick access to key features

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or later)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio / Xcode (for mobile development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/smart-farming-app.git
   cd smart-farming-app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

4. Run on your device:
   - iOS: Press `i` in the terminal or scan the QR code with your iPhone camera
   - Android: Press `a` in the terminal or scan the QR code with the Expo Go app
   - Web: Press `w` in the terminal

## 📱 Supported Platforms
- iOS 13.0+
- Android 5.0+
- Web (Progressive Web App)

## 🛠️ Tech Stack

### Frontend
- React Native
- Expo
- Expo Router
- React Navigation
- React Native Paper (UI Components)
- Redux (State Management)

### Backend
- Node.js
- Express.js
- MongoDB (Database)
- RESTful API

### Development Tools
- Expo DevTools
- React Native Debugger
- ESLint & Prettier
- Git & GitHub

## 📂 Project Structure

```
smart-farming-app/
├── app/                    # Main application screens
│   ├── (app)/              # Authenticated app screens
│   │   ├── dashboard/      # Dashboard components
│   │   ├── employees/      # Employee management
│   │   ├── irrigation/     # Irrigation control
│   │   └── surveillance/   # Farm surveillance
│   └── (auth)/             # Authentication screens
├── assets/                 # Images, fonts, and other static files
├── components/             # Reusable UI components
├── constants/              # App constants and theme
├── context/                # React Context providers
├── hooks/                  # Custom React hooks
└── utils/                  # Utility functions
```

## 🔧 Configuration

1. Create a `.env` file in the root directory:
   ```env
   EXPO_PUBLIC_API_URL=http://your-backend-url.com/api
   # Add other environment variables here
   ```

2. Update the backend URL in `context/EmployeeService.js` if needed.

## 📱 Building for Production

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

### Web
```bash
expo export:web
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

For any queries or support, please contact: [your.email@example.com](mailto:your.email@example.com)

---

<div align="center">
  Made with ❤️ by Your Team Name
</div>
