# Walk-in User Form

A React-based form application for collecting walk-in candidate information at warehouse locations. This form is designed to be accessed via QR code scanning and provides a streamlined interface for registering new candidates.

## Features

- **QR Code Integration**: Automatically captures warehouse ID from URL parameters
- **Comprehensive Data Collection**: Collects personal, contact, and employment information
- **Form Validation**: Client-side validation with real-time error feedback
- **Responsive Design**: Mobile-friendly interface built with Material-UI
- **Dark Theme**: Professional dark blue theme optimized for warehouse environments

## Form Fields

### Personal Information
- Name (required)
- Mobile Number (required, 10 digits)
- Aadhar Number (required, 12 digits with auto-formatting)
- Address (required)
- Gender (Male/Female)
- Age (required, 2 digits max)

### Employment Details
- Type (Full Time/Part Time)
- Referrer Entity (required)
- Reference (Internal/External/Walk-in)
- Designation (20+ options including Picker, ATL, TL, Store Manager, etc.)

## Technology Stack

- **React 18** with TypeScript
- **Material-UI (MUI) v5** for UI components
- **React Router DOM** for navigation
- **Zustand** for state management
- **Custom CSS** with CSS variables for theming

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the walk-ins-form directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm start
   ```

2. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Building for Production

```bash
npm run build
```

## 🚀 Deployment

### Quick Deploy Options

**GitHub Pages (Live Demo):**
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://hacksorcerer.github.io/Walkins)

**One-Click Deploy:**
- [![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/HackSorcerer/Walkins)
- [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/HackSorcerer/Walkins)

### Manual Deployment

```bash
# GitHub Pages
npm run deploy

# Vercel
npm run deploy:vercel

# Netlify
npm run deploy:netlify
```

📖 **Detailed deployment guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md)

## Usage

### QR Code Integration
The form can be accessed with a warehouse ID parameter:
```
http://localhost:3000?warehouseId=YOUR_WAREHOUSE_ID
```

### Form Submission
- All required fields must be filled before submission
- Form validation provides real-time feedback
- Currently uses simulated API call (1.5-second timeout)
- Submit button shows loading state during processing

## Form Validation

- **Name**: Required field
- **Mobile**: Required, exactly 10 digits
- **Aadhar**: Required, exactly 12 digits
- **Address**: Required field
- **Gender**: Required selection
- **Age**: Required, maximum 2 digits
- **Type**: Required selection
- **Referrer Entity**: Required field
- **Reference**: Required selection
- **Designation**: Required selection

## Customization

### Styling
The application uses CSS variables defined in `src/styles/globals.css` for easy theming:
- Primary colors
- Background colors
- Text colors
- Border colors

### Form Fields
To add or modify form fields:
1. Update the `formData` state object
2. Add validation logic in the `validate()` function
3. Add the UI component in the form JSX

## Development

### Project Structure
```
src/
├── components/
│   └── Form.tsx          # Main form component
├── styles/
│   └── globals.css       # Global styles and CSS variables
├── types/
│   └── common.ts         # TypeScript type definitions
├── App.tsx               # Main app component
└── index.tsx             # Application entry point
```

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## License

This project is part of the HRMS (Human Resource Management System) suite.