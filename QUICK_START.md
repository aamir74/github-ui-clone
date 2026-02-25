# Quick Start Guide

## 🚀 Running the Application

### First Time Setup
```bash
cd github-profile
npm install --legacy-peer-deps
npm run dev
```

### Subsequent Runs
```bash
cd github-profile
npm run dev
```

The application will open at `http://localhost:5173` (or the next available port).

## 🔧 If You Encounter Errors

### Error: Module export issues with Chakra UI

**Solution:** The project uses Chakra UI v2.8.2 which is compatible with the codebase.

If you need to reinstall dependencies:
```bash
cd github-profile
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run dev
```

### Error: Port already in use

Vite will automatically try the next available port (5174, 5175, etc.).

Or you can kill the process using that port and restart.

## 📦 Dependencies

- **Chakra UI:** v2.8.2 (UI component library)
- **React:** 19.x
- **Vite:** 5.4.11 (compatible with Node.js 20.11.0)
- **Recharts:** For charts and graphs
- **Axios:** For API calls
- **React Icons:** For icons

## 🎯 Key Features

1. **User Profile** - Fetches real data from GitHub API
2. **Contribution Graph** - Interactive 365-day heatmap
3. **Popular Repositories** - Grid layout with mock data
4. **Activity Overview** - Statistics and bar chart
5. **Working Tabs** - Overview, Repositories, Projects, Packages

## 🌐 Current Status

✅ All components working
✅ API integration functional
✅ Responsive design implemented
✅ All tabs operational

## 📍 Access the Application

**Local URL:** http://localhost:5173 (or next available port)

The terminal will show you the exact port when the server starts.

---

**Need Help?** Check the main README.md for detailed documentation.
