# Solar Energy Management System

A modern, responsive web frontend for an AI-powered Solar Energy Management System. This application monitors solar generation, battery storage, energy consumption, and intelligently switches between solar and battery power.

## 🚀 Features

### 🎨 General UI Requirements
- Clean, modern dashboard with dark/light mode toggle
- Real-time data visualization with charts (line, bar, donut, area)
- Responsive design for mobile and desktop
- Sidebar navigation with icons
- Real-time data updates via backend API

### 📌 Pages and Features

#### 1. **Login / Authentication Page**
- User login with email/password
- Registration functionality
- Clean and minimal design
- Demo credentials: `admin@solar.com` / `password`

#### 2. **Dashboard (Main Page)**
- **Top KPIs:**
  - Current solar generation (W)
  - Battery charge (%)
  - Current load (W)
  - Grid usage (if applicable)

- **Live Charts:**
  - Real-time solar power production vs. consumption (line chart)
  - Battery charge/discharge status (area chart)
  - Energy source breakdown (donut chart)

- **Smart Decision Indicator:**
  - Display current energy source (solar/battery/grid)
  - Show reason for switching
  - Efficiency metrics

- **Recent Events Panel:**
  - Logs of energy source switching
  - Battery thresholds and alerts

#### 3. **Energy Flow Page**
- Interactive diagram showing: Solar Panel → Battery → Load → Grid
- Real-time energy flow visualization
- Flow statistics and efficiency metrics
- Tooltips with live data on each component

#### 4. **Battery Management Page**
- Battery charge/discharge curve (historical)
- Temperature monitoring
- Threshold settings for battery management
- Battery health status and cycle count

#### 5. **Load Management Page**
- View connected loads and consumption patterns
- Load prioritization (high/medium/low)
- Load scheduling features
- Individual load control (on/off)

#### 6. **Forecast & Analytics Page**
- AI solar generation forecasts (hourly & daily)
- Weather forecast integration
- Predictive energy flow recommendations
- Detailed forecast tables

#### 7. **Settings Page**
- API configuration (connect to backend endpoints)
- Theme customization
- User preferences (language, timezone, units)
- Notification settings

#### 8. **Developer Page (Admin Only)**
- API testing interface
- Debug logs for system health
- Energy flow simulation tools
- System status monitoring

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Lucide React** - Icon library
- **Context API** - State management

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd solar-energy-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Login
- **Email:** `admin@solar.com`
- **Password:** `password`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.js       # Main layout with sidebar
│   ├── Header.js       # Top header with theme toggle
│   ├── Sidebar.js      # Navigation sidebar
│   └── ProtectedRoute.js # Authentication wrapper
├── contexts/           # React contexts
│   ├── AuthContext.js  # Authentication state
│   └── ThemeContext.js # Dark/light mode
├── pages/              # Page components
│   ├── Login.js        # Authentication page
│   ├── Dashboard.js    # Main dashboard
│   ├── EnergyFlow.js   # Energy flow visualization
│   ├── BatteryManagement.js # Battery monitoring
│   ├── LoadManagement.js # Load control
│   ├── Forecast.js     # AI forecasts
│   ├── Settings.js     # System settings
│   └── Developer.js    # Developer tools
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## 🎨 Design System

### Color Palette
- **Primary:** Blue (#0ea5e9)
- **Solar:** Yellow (#eab308)
- **Battery:** Green (#22c55e)
- **Grid:** Gray (#64748b)

### Components
- **Cards:** Consistent card design with shadows
- **Buttons:** Primary and secondary button styles
- **Charts:** Responsive chart containers
- **Forms:** Consistent form styling

## 🔌 Backend Integration

The frontend is designed to easily connect to backend APIs:

### API Endpoints
- `GET /get_forecasts` - Solar generation forecasts
- `GET /get_realtime_status` - Current system status
- `POST /set_battery_threshold` - Battery threshold settings
- `POST /simulate_load` - Load simulation

### Error Handling
- Graceful error handling with user notifications
- Loading states for API calls
- Fallback data for offline scenarios

## 📱 Responsive Design

- **Mobile-first** approach
- **Breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly** interface
- **Collapsible sidebar** on mobile

## 🌙 Dark Mode

- **System preference** detection
- **Manual toggle** in header
- **Persistent** theme selection
- **Consistent** styling across all components

## 🔧 Development

### Available Scripts
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Code Style
- **ESLint** configuration included
- **Prettier** formatting
- **Component-based** architecture
- **Custom hooks** for reusable logic

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```
REACT_APP_API_BASE_URL=https://api.solar-energy.com
REACT_APP_VERSION=1.0.0
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Built with ❤️ for sustainable energy management** 