# 🌤️ Weather Dashboard

A professional, modern weather dashboard built with React and Vite. Features a clean white/blue color scheme, real-time weather data, hourly forecasts, and a beautiful city skyline illustration.

![Weather Dashboard](./screenshots/dashboard-preview.png)

## ✨ Features

- 🔍 **City Search with Autocomplete** - Search for any city worldwide with intelligent suggestions
- 🌡️ **Real-time Weather Data** - Current temperature, humidity, wind speed, and more
- 📊 **Hourly Forecast Chart** - Interactive area chart showing upcoming weather
- 🎨 **Beautiful UI Design** - Clean, professional interface matching premium weather apps
- 🌙 **Dark Mode Support** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 18](https://react.dev/) | UI Framework |
| [Vite](https://vitejs.dev/) | Build Tool & Dev Server |
| [Recharts](https://recharts.org/) | Chart Library |
| [Lucide React](https://lucide.dev/) | Icon Library |
| [Axios](https://axios-http.com/) | HTTP Client |
| [OpenWeatherMap API](https://openweathermap.org/api) | Weather Data |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenWeatherMap API key (optional for demo mode)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/samsinada/symmetrical-octo-lamp.git
   cd symmetrical-octo-lamp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your OpenWeatherMap API key:
   ```
   VITE_OPENWEATHERMAP_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Demo Mode

The app includes a demo mode that works without an API key. It provides simulated weather data for common cities like New York, London, Tokyo, and more.

## 📁 Project Structure

```
src/
├── components/
│   ├── CityIllustration/   # SVG city skyline
│   ├── Header/             # Top header with search
│   ├── HourlyForecast/     # Area chart component
│   ├── SearchBar/          # City search with autocomplete
│   ├── Sidebar/            # Left panel with temperature
│   └── WeatherCard/        # Weather detail cards
├── hooks/
│   ├── useCitySearch.js    # Search with debouncing
│   └── useWeather.js       # Weather data management
├── services/
│   └── weatherService.js   # API integration
├── App.jsx                 # Main application
├── App.css                 # App styles
├── index.css               # Global styles & design system
└── main.jsx                # Entry point
```

## 🎨 Design System

The app uses a comprehensive CSS design system with:

- **CSS Variables** for colors, spacing, shadows, and typography
- **Light/Dark Theme** support
- **Responsive breakpoints** for mobile, tablet, and desktop
- **Inter font family** from Google Fonts

### Color Palette

| Variable | Light Mode | Dark Mode |
|----------|------------|-----------|
| `--primary-500` | `#0ea5e9` | `#0ea5e9` |
| `--bg-primary` | `#ffffff` | `#0f172a` |
| `--text-primary` | `#1e293b` | `#f1f5f9` |

## 📡 API Integration

### OpenWeatherMap API

The app uses OpenWeatherMap's One Call API 3.0 which provides:

- Current weather conditions
- 48-hour forecast
- Daily forecast (7 days)
- Weather alerts

**Free Tier Limits:** 1,000 API calls/day

### Getting an API Key

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Subscribe to the "One Call API 3.0" (free tier available)
3. Copy your API key
4. Add it to your `.env` file

## 🧪 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspiration from modern weather applications
- [OpenWeatherMap](https://openweathermap.org/) for the weather API
- [Lucide](https://lucide.dev/) for beautiful icons
- [Recharts](https://recharts.org/) for the chart library

---

Made with ❤️ | [symmetrical-octo-lamp](https://github.com/samsinada/symmetrical-octo-lamp)
