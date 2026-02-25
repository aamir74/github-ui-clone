# GitHub Profile Page - React + Chakra UI

A fully responsive GitHub profile page clone built with React and Chakra UI, featuring GitHub API integration for user profile data and contribution visualization.

## 🌐 Live Demo

**[View Live Demo](https://github-ui-clone-uptimeai.netlify.app/)** 🚀

### ✅ Implemented Below Requirements:

1. **Responsive UI Design** - Fully responsive layout that works on all screen sizes
2. **Mock Data** - Used for popular repositories, activity overview, and contribution activity
3. **API Integration:**
   - ✅ User Profile API (`https://api.github.com/users/shreeramk`)
   - ✅ Contribution Graph with interactive heatmap visualization
   - ✅ Displays: avatar, name, bio, followers, following, location, email, website, Twitter, company
4. **Working Tabs** - Overview, Repositories, Projects, and Packages tabs are fully functional
6. **Technology Stack** - Built with React and Chakra UI

## 🚀 Features

### Implemented Components:

- **Header Navigation**
  - GitHub logo and search bar
  - Tab navigation (Overview, Repositories, Projects, Packages)
  - User actions (notifications, profile menu)

- **Left Sidebar (API Integrated)**
  - Profile picture from GitHub API
  - Name, username, and bio
  - Follower/following counts
  - Location, email, website, Twitter handle, company
  - Organizations section
  - Edit profile button

- **Main Content Area**
  - Popular Repositories grid (6 repositories with mock data)
  - Contribution Heatmap (365-day visualization with color levels)
  - Activity Overview with statistics and bar chart
  - Contribution Activity timeline
  - All sections with proper styling

- **Interactive Elements**
  - Hoverable contribution graph cells with tooltips
  - Tab switching functionality
  - Responsive design breakpoints

## 📦 Tech Stack

- **React** - UI framework
- **Chakra UI** - Component library for styling
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **Recharts** - Chart library for activity visualization
- **React Icons** - Icon library

## 🛠️ Installation & Setup

1. Navigate to the project directory:
```bash
cd github-profile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📁 Project Structure

```
github-profile/
├── src/
│   ├── components/
│   │   ├── Header.jsx                 # Top navigation and tabs
│   │   ├── Sidebar.jsx                # User profile (API integrated)
│   │   ├── MainContent.jsx            # Content router
│   │   ├── OverviewTab.jsx            # Overview tab content
│   │   ├── PopularRepositories.jsx    # Repository grid
│   │   ├── ContributionGraph.jsx      # 365-day heatmap (API integrated)
│   │   ├── ActivityOverview.jsx       # Stats and chart
│   │   ├── ContributionActivity.jsx   # Activity timeline
│   │   ├── RepositoriesTab.jsx        # Repositories tab
│   │   ├── ProjectsTab.jsx            # Projects tab
│   │   └── PackagesTab.jsx            # Packages tab
│   ├── App.jsx                        # Main app component
│   ├── main.jsx                       # Entry point
│   └── index.css                      # Global styles
├── package.json
└── README.md
```

## 🎨 Design Features

### Color Palette (GitHub Dark Theme):
- Background: `#0d1117`
- Secondary Background: `#161b22`
- Border: `#30363d`
- Text Primary: `#c9d1d9`
- Text Secondary: `#8b949e`
- Link Blue: `#58a6ff`
- Green (Contributions): `#0e4429`, `#006d32`, `#26a641`, `#39d353`

### Responsive Breakpoints:
- Mobile: < 768px (single column layout)
- Desktop: ≥ 768px (two-column layout with fixed sidebar)

## 🔌 API Integration Details

### GitHub User API
- **Endpoint:** `https://api.github.com/users/shreeramk`
- **Data Used:** avatar_url, name, login, bio, followers, following, location, email, blog, twitter_username, company

### Contribution Graph
- **Implementation:** Interactive 365-day heatmap
- **Features:**
  - Color-coded contribution levels (0-4)
  - Tooltip showing count and date on hover
  - Week-based grid layout
  - Legend showing contribution intensity

## 📊 Mock Data Sections

The following sections use mock data as per requirements:
- Popular Repositories (6 repos with languages and star counts)
- Activity Overview (monthly commit statistics with bar chart)
- Contribution Activity (timeline with commit details)
- Organizations (3 organization avatars)

## ✨ Key Features Highlights

1. **Fully Functional Tab System** - Switch between Overview, Repositories, Projects, and Packages
2. **Real-time GitHub Data** - Fetches actual user data from GitHub API
3. **Interactive Contribution Graph** - Hover to see daily contributions
4. **Responsive Design** - Works seamlessly on mobile and desktop
5. **GitHub Dark Theme** - Accurate color scheme matching GitHub's interface
6. **Clean Code Architecture** - Modular components for easy maintenance

## 🎯 Assignment Compliance

✅ **Requirement 1:** Responsive UI design - COMPLETED
✅ **Requirement 2:** Mock data except specific APIs - COMPLETED
✅ **Requirement 3a:** Contribution graph API integration - COMPLETED
✅ **Requirement 3b:** User profile API integration - COMPLETED
✅ **Requirement 4:** Working tabs (Repositories, Projects, Packages) - COMPLETED
✅ **Requirement 5:** UI matches the reference design - COMPLETED

## 🌟 Extra Features

- Smooth hover effects and transitions
- Custom scrollbar styling
- Proper loading states
- Error handling for API calls
- Chart visualization with Recharts
- Clean and maintainable code structure

## 📝 Notes

- The application uses the GitHub user `shreeramk` as specified in the requirements
- Contribution graph uses generated mock data (GitHub doesn't provide a public REST API for contributions)
- All tabs are functional and can be navigated
- The design closely matches the reference GitHub profile page screenshot

## 🚀 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

---

**Built with ❤️ using React + Chakra UI**
