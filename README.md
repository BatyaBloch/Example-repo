# React Web App

A modern React web application built with Vite for fast development and optimal performance.

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 16 or higher recommended).

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173` (or another port if 5173 is busy).

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
├── src/
│   ├── App.jsx          # Main app component
│   ├── App.css          # App-specific styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies
```

## 🎨 Features

- ⚡ Fast development with Vite
- ⚛️ React 18 with modern hooks
- 🎨 Beautiful, responsive UI design
- 🔥 Hot Module Replacement (HMR)
- 📱 Mobile-friendly responsive design
- 🗺️ Real location-based activity search with OpenStreetMap (FREE, no key needed!) or Foursquare (optional)

## 🔑 Real Activity Data - FREE & Ready to Use!

The app now uses **OpenStreetMap's Nominatim API** by default - it's **completely FREE** and requires **NO API key**! 🎉

### How It Works

1. **OpenStreetMap (Default - FREE!):**
   - ✅ No API key needed
   - ✅ Works immediately out of the box
   - ✅ Great coverage of parks, museums, beaches, and attractions in Israel
   - ✅ Automatically fetches real activities when you set your location

2. **Foursquare (Optional - Better Data Quality):**
   - If you want even better data quality, you can optionally add a Foursquare API key
   - Visit [Foursquare Developer Portal](https://developer.foursquare.com/docs/getting-started)
   - Sign up for a free account and create a new app
   - Add your API key in Settings (⚙️ button) → "Foursquare API Key" section
   - The app will automatically use Foursquare if configured, otherwise OpenStreetMap

3. **Without any API:**
   - The app will use sample activities (mock data)
   - All features work, but results are limited to predefined activities

**Note:** OpenStreetMap is free forever with no rate limits for reasonable use. Foursquare's free tier has rate limits but is sufficient for personal use.

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features

## 📝 Next Steps

- Edit `src/App.jsx` to start building your app
- Add new components in the `src/` directory
- Customize styles in `src/App.css` and `src/index.css`

Happy coding! 🎉

