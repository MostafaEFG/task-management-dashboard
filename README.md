# Task Management Dashboard

A modern, production-ready Task Management Dashboard built with **Angular 21** demonstrating enterprise-level development practices, modern Angular features, and best practices.

![Angular](https://img.shields.io/badge/Angular-21.2.0-red) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue) ![Material](https://img.shields.io/badge/Material-21.2.0-purple)

## 🌐 Live Demo

**GitHub Repository**: [https://github.com/MostafaEFG/task-management-dashboard](https://github.com/MostafaEFG/task-management-dashboard)

**Live App**: [https://mostafaefg.github.io/task-management-dashboard/](https://mostafaefg.github.io/task-management-dashboard/)

## 📥 Quick Start

### Clone & Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/MostafaEFG/task-management-dashboard.git

# 2. Navigate to project directory
cd task-management-dashboard

# 3. Install dependencies
npm install

# 4. Start the API server (in one terminal)
npm run api

# 5. Start the Angular app (in another terminal)
npm start

# 6. Open your browser
# Navigate to http://localhost:4200
```

**Note for Windows PowerShell Users**: If you get an execution policy error, run this first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
```

## 🚀 Features

### Core Functionality
- ✅ **Complete CRUD Operations** - Create, read, update, and delete tasks
- 🔍 **Real-time Search** - Search across task titles and descriptions
- 🎯 **Advanced Filtering** - Filter by status, priority, and assignee
- 📊 **Dashboard Statistics** - Visual cards showing task metrics
- 👥 **User Assignment** - Assign tasks to team members
- 🏷️ **Tagging System** - Organize tasks with custom tags
- ⚠️ **Overdue Detection** - Automatic detection and highlighting of overdue tasks
- 📱 **Responsive Design** - Fully responsive across mobile, tablet, and desktop

### Technical Highlights
- 🎯 **Standalone Components** - Modern Angular 21 standalone architecture
- 🔔 **Signals** - Reactive state management using Angular Signals
- 🧩 **Smart/Dumb Component Pattern** - Clean separation of concerns
- ⚡ **OnPush Change Detection** - Optimized performance
- 📝 **Reactive Forms** - Type-safe form handling with validation
- 🎨 **Material Design** - Angular Material UI components
- 🧪 **Unit Testing** - Comprehensive test coverage ready
- 📐 **ESLint & Prettier** - Code quality and formatting
- 🎭 **TypeScript** - Full type safety

## 🛠️ Setup & Installation

### System Requirements
- **Node.js**: 18.x or higher ([Download here](https://nodejs.org/))
- **npm**: 9.x or higher (comes with Node.js)
- **Operating System**: Windows, macOS, or Linux
- **Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

### Detailed Installation Steps

1. **Navigate to the project directory**
```bash
cd task-management-dashboard
```

2. **Install dependencies**
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
npm install
```

3. **Generate fresh mock data** (if needed)
```bash
cd ..
node data-fetching/generate-data.js
cd task-management-dashboard
```

4. **Start the mock API server** (Terminal 1)
```bash
npm run api
```

5. **Start the Angular development server** (Terminal 2)
```bash
npm start
```

6. **Open your browser**
Navigate to `http://localhost:4200`

The API server runs on `http://localhost:3000`

## 📜 Available Scripts

```bash
# Development
npm start              # Start Angular dev server
npm run api           # Start mock API server

# Build
npm run build         # Production build
npm run watch         # Development build with watch

# Code Quality
npm run lint          # Run ESLint
npm run format        # Format code with Prettier

# Testing
npm test              # Run unit tests
```

## 🔧 Troubleshooting

### Common Issues

**1. PowerShell Execution Policy Error**
```powershell
# Run this command before npm commands:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
```

**2. Port 3000 or 4200 Already in Use**
```bash
# Windows - Kill process on specific port
Get-NetTCPConnection -LocalPort 3000 | Select-Object -ExpandProperty OwningProcess | Stop-Process -Force

# Or change the port in package.json or run:
npm start -- --port 4201
```

**3. Material Icons Not Showing**
- Make sure you have internet connection (icons loaded from Google Fonts)
- Check browser console for any errors
- Clear browser cache and hard refresh (Ctrl+Shift+R)

**4. Node Modules Issues**
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🏗️ Architecture & Design Patterns

### 1. **Standalone Components**
All components use Angular's modern standalone API for better tree-shaking and simpler architecture.

### 2. **Smart/Dumb Component Pattern**
- **Smart Components**: Manage state, handle business logic (DashboardComponent)
- **Dumb Components**: Pure presentation, receive data via @Input() (TaskCardComponent, StatisticCardComponent)

### 3. **Signals for State Management**
Using Angular Signals for reactive, efficient state management with automatic dependency tracking.

### 4. **Service Layer**
Encapsulates business logic and API communication (TaskService, StatisticsService).

## ⚡ Performance Optimizations

1. **OnPush Change Detection** - All presentational components use OnPush strategy
2. **Computed Signals** - Automatic memoization of derived state
3. **TrackBy Functions** - Efficient list rendering with track expressions
4. **Lazy Loading Ready** - Architecture supports feature module lazy loading

## 📡 API Endpoints

### Base URL: `http://localhost:3000`

- `GET /statistics` - Get dashboard statistics
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get single task
- `POST /tasks` - Create new task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## 📁 Project Structure

```
src/app/
├── models/              # Data models and TypeScript interfaces
├── services/            # Business logic and API services
├── components/          # Presentational (Dumb) components
│   ├── sidebar/
│   ├── header/
│   ├── statistic-card/
│   ├── task-card/
│   ├── task-board/
│   ├── task-form-dialog/
│   └── confirm-dialog/
└── pages/               # Smart (Container) components
    └── dashboard/
```

## 🎯 Key Technical Decisions

**Why Signals?** - Fine-grained reactivity, better performance, Angular's future direction

**Why Standalone Components?** - Better tree-shaking, simpler architecture, future-proof

**Why Material Design?** - Consistent, accessible, well-tested UI components

**Why Smart/Dumb Pattern?** - Better testability, reusability, and maintainability

## 🧪 Testing

The project is configured with Vitest for unit testing. Run tests with:

```bash
npm test
```

Test coverage goal: 80% minimum

## ⚠️ Known Limitations

1. No authentication system
2. No drag-and-drop implementation (ready for future addition)
3. No chart visualizations yet (Chart.js is installed)
4. Basic error handling (can be enhanced)

## 🚀 Future Improvements

- Implement drag-and-drop task reordering
- Add Chart.js visualizations for analytics
- Implement activity feed
- Add dark mode support
- Enhance accessibility features
- Add E2E tests with Playwright
- Implement PWA features

## 📝 Code Quality

- ESLint configuration for TypeScript and Angular
- Prettier for consistent code formatting
- TypeScript strict mode enabled
- Comprehensive JSDoc comments

## 👨‍💻 Development Notes

This project demonstrates:
- Modern Angular 21 features (Signals, Standalone Components)
- Enterprise-level architecture patterns
- Performance optimization techniques  
- Type-safe development with TypeScript  
- Clean code principles and SOLID design

---

**Built with ❤️ using Angular 21**

