# 📅 Day.js Demo

A comprehensive, interactive demo application showcasing all Day.js functionality including date formatting, manipulation, comparison, validation, localization, backend interaction, duration calculations, and timezone handling.

This project demonstrates practical examples of all features mentioned in the Day.js proposal document.

## Features

- ✅ Date Formatting (Display Formatting)
- ✅ Date Manipulation (Adding and Subtracting)
- ✅ Date Comparison and Validation
- ✅ Localization (i18n) with multiple locales
- ✅ Backend Interaction (FE ↔ BE)
- ✅ Duration Calculations
- ✅ Timezone Handling

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Day.js** - Date manipulation library

## Getting Started

### Prerequisites

- Node.js 16+ and npm (or yarn/pnpm)

### Installation

1. Navigate to the project directory:
```bash
cd dayjs-demo
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

Open your browser and navigate to the URL shown in the terminal. The app features an interactive navigation menu where you can explore all Day.js functionalities.

### Build

Create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
dayjs-demo/
├── src/
│   ├── components/          # React components for each feature
│   │   ├── DateFormatting.jsx
│   │   ├── DateManipulation.jsx
│   │   ├── DateComparison.jsx
│   │   ├── Localization.jsx
│   │   ├── BackendInteraction.jsx
│   │   ├── DurationCalculation.jsx
│   │   └── Timezone.jsx
│   ├── lib/
│   │   └── dayjs.js         # Day.js configuration with plugins
│   ├── App.jsx              # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Tailwind CSS imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Day.js Plugins Used

- `dayjs/plugin/utc` - UTC support
- `dayjs/plugin/timezone` - Timezone support
- `dayjs/plugin/isBetween` - Range checking
- `dayjs/plugin/duration` - Duration calculations

## Locales Supported

- English (en)
- Spanish (es)
- French (fr)
- German (de)

## Features Demonstrated

### 1. Date Formatting
- ISO format (`YYYY-MM-DD HH:mm:ss`)
- User-friendly format (`dddd, MMMM D, YYYY`)
- Short date (`MM/DD/YYYY`)
- Time only (`h:mm A`)
- Relative time (`fromNow()`)

### 2. Date Manipulation
- Adding/subtracting days, months, years, hours
- Automatic handling of month/year boundaries
- Immutable operations

### 3. Date Comparison & Validation
- `isAfter()`, `isBefore()`, `isSame()`
- `isBetween()` (with plugin)
- `isValid()` for date validation

### 4. Localization (i18n)
- Multiple locale support
- Locale-specific date formatting
- Dynamic locale switching

### 5. Backend Interaction
- **FE → BE**: Converting local dates to ISO 8601 UTC format
- **BE → FE**: Parsing UTC dates and displaying in local timezone
- Clipboard copy functionality

### 6. Duration Calculations
- Calculating differences between dates
- Displaying duration in days, hours, minutes, seconds
- Humanized breakdown

### 7. Timezone Handling
- Converting between timezones
- UTC conversions
- Multiple timezone support (America, Europe, Asia, Australia)

## Usage Examples

Each section in the demo is interactive and allows you to:
- Modify dates using date pickers
- See real-time updates of formatted dates
- Test different scenarios
- Copy formatted strings to clipboard (where applicable)

## Browser Support

This application works in all modern browsers that support:
- ES6+ JavaScript
- React 18
- CSS Grid and Flexbox (for Tailwind CSS)
