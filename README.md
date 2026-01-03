# 🌤️ Weather Dashboard

A modern, responsive weather dashboard built with React + Vite. Features real-time weather data, city search, and beautiful UI.

## Screenshots

### Hero Page
![Hero Page](./screenshots/hero-page.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

## ✨ Features

- 🔍 **City Search** - Autocomplete with 40+ cities
- 🌡️ **Real-time Weather** - Temperature, humidity, wind, UV index
- 📊 **Hourly Forecast** - Interactive chart with precipitation data
- 🌙 **Dark Mode** - Toggle between light/dark themes
- 📍 **Location Detection** - Use current location
- 📱 **Responsive** - Works on desktop, tablet, mobile

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/samsinada/symmetrical-octo-lamp.git
cd symmetrical-octo-lamp

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

## 🔑 API Setup (Optional)

The app works in demo mode without an API key. For real weather data:

1. Get a free key from [OpenWeatherMap](https://openweathermap.org/api)
2. Create `.env` file:
   ```
   VITE_OPENWEATHERMAP_API_KEY=your_key_here
   ```

## 🛠️ Tech Stack

- **React 18** + **Vite**
- **Recharts** for charts
- **Lucide React** for icons
- **React Router** for navigation

## 📁 Project Structure

```
src/
├── components/     # UI components
├── context/        # Auth & Settings contexts
├── hooks/          # Custom hooks
├── pages/          # Page components
└── services/       # API services
```

## 🤝 Contributing

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push (`git push origin feature/amazing`)
5. Open Pull Request

## 📄 License

MIT License

---

Made with ❤️ | [View on GitHub](https://github.com/samsinada/symmetrical-octo-lamp)
