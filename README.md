# PulseVaaniOS - Clinic Management Platform

A voice-first, offline-friendly clinic management platform designed for semi-urban Indian healthcare providers. Built with React, Tailwind CSS, and optimized for tablet-first usage.

## 🎯 Target Users

- Doctors and reception staff in towns like Latur
- Healthcare providers handling unpredictable walk-ins
- Clinics with flexible work hours and manual billing
- Users with minimal digital literacy

## ✨ Features

### 🏥 Doctor Console
- **Voice Recording**: Simulate voice notes for consultations
- **Patient Queue**: Real-time patient management
- **Auto-fill**: Symptoms and prescription suggestions
- **Consultation Notes**: Comprehensive patient records
- **History View**: Past consultation records

### 👥 Reception Dashboard
- **Patient Management**: Add new patients and manage walk-ins
- **Appointment Types**: Walk-in vs reserved slots
- **Wait Time Estimates**: Real-time queue management
- **Patient Search**: Quick patient lookup
- **Status Tracking**: Waiting, in-consultation, completed

### 💰 Finance Dashboard
- **Daily Bills**: Complete billing table with payment status
- **Revenue Charts**: Weekly and monthly revenue visualization
- **Payment Tracking**: Cash, Card, UPI payment methods
- **Export Reports**: Financial data export capabilities
- **Real-time Stats**: Revenue, paid, and pending amounts

### ⚙️ Admin Panel
- **Doctor Management**: Add, edit, and manage doctor profiles
- **Schedule Management**: Set consultation schedules and timings
- **Pricing Control**: Configure consultation fees and types
- **Report Generation**: Export various clinic reports
- **System Configuration**: Clinic-wide settings

## 🛠️ Technical Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Tailwind CSS with custom healthcare theme
- **Icons**: Lucide React for consistent iconography
- **Charts**: Recharts for data visualization
- **Routing**: React Router DOM for navigation
- **Responsive**: Tablet-first design (10-inch tablets)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pulse-vaanios
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## 📱 Design Philosophy

### Tablet-First Approach
- Optimized for 10-inch tablets commonly used in clinics
- Touch-friendly interface with large buttons
- Responsive design that works on desktop and mobile

### Offline-Friendly Features
- Offline status indicator in the top navigation
- Local data storage capabilities
- Graceful degradation when connectivity is poor

### Healthcare-Focused UI
- Clean, soft color palette (green, white, gray)
- Clear call-to-action buttons
- Intuitive navigation with healthcare icons
- Accessible design for users with minimal digital literacy

## 🎨 Color Scheme

- **Primary**: Green (#22c55e) - Represents health and growth
- **Secondary**: Gray scale for professional appearance
- **Accent**: Blue for interactive elements
- **Status Colors**: 
  - Green: Success/Completed
  - Yellow: Warning/Pending
  - Red: Error/Overdue
  - Blue: Information/Active

## 📊 Dummy Data

The application includes comprehensive dummy data to simulate real clinic operations:

- **Patients**: 4 sample patients with different statuses
- **Doctors**: 3 doctors with various specializations
- **Bills**: 5 sample bills with different payment statuses
- **Schedules**: 3 doctor schedules for different days
- **Revenue Data**: Weekly and monthly revenue charts

## 🔧 Customization

### Adding New Features
1. Create new components in `src/components/`
2. Add routes in `src/App.js`
3. Update navigation in `src/components/Navbar.js`

### Styling
- Modify `src/index.css` for global styles
- Update `tailwind.config.js` for theme customization
- Use Tailwind utility classes for component styling

### Data Management
- Replace dummy data with real API calls
- Implement proper state management (Redux/Context)
- Add data persistence for offline functionality

## 📁 Project Structure

```
pulse-vaanios/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── DoctorConsole.js
│   │   ├── ReceptionDashboard.js
│   │   ├── FinanceDashboard.js
│   │   └── AdminPanel.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **AWS S3**: Upload the `build` folder to S3 bucket
- **Local Server**: Serve the `build` folder with any static server

## 🔮 Future Enhancements

- **Voice Integration**: Real voice recording and transcription
- **Offline Sync**: Data synchronization when online
- **Multi-language**: Hindi, Marathi, and English support
- **Mobile App**: React Native version
- **Backend Integration**: Full-stack implementation
- **Payment Gateway**: Integrated payment processing
- **SMS Notifications**: Appointment reminders
- **Inventory Management**: Medicine and equipment tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for Indian healthcare providers** 