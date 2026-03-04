# Job Application Portal - Frontend

A professional, fully functional Job Application Portal built with React.js. This frontend-only application allows job seekers to browse jobs, apply for positions, and track their applications using mock data and localStorage.

## 🚀 Features

### User Authentication
- **Mock Login System** - Pre-configured demo credentials for testing
- **User Registration** - Create new accounts with validation
- **Role-Based Access** - Different user roles (User, Recruiter, Admin)
- **Session Persistence** - Authentication state stored in localStorage

### Job Management
- **Job Listings** - Browse all available jobs with detailed information
- **Advanced Filtering** - Filter by location, job type, salary range, and keywords
- **Job Search** - Real-time search functionality
- **Job Details** - Comprehensive job information with requirements and benefits
- **Application Tracking** - Track all submitted applications and their status

### Application System
- **Job Application Form** - Apply with resume upload and cover letter
- **Resume Management** - Upload and manage resume files
- **Application Status** - Track application progress (Pending, Accepted, Rejected, Interview Scheduled)
- **Application History** - View all past applications

### User Dashboard
- **Statistics** - View application statistics and status breakdown
- **Application Table** - Sortable and filterable application list
- **Status Updates** - Real-time updates on application status

### Admin Features
- **System Overview** - Dashboard with key metrics
- **User Management** - View and manage user accounts
- **Job Management** - Oversee job listings and postings
- **Application Management** - Monitor all applications

### Design & UX
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Tailwind CSS** - Modern, utility-first CSS framework
- **Clean UI** - Professional and intuitive interface
- **Accessibility** - WCAG compliant components

## 📋 Tech Stack

- **React 18** - UI library
- **React Router DOM 6** - Client-side routing
- **Tailwind CSS 3** - Styling framework
- **Axios** - HTTP client (configured for mock API)
- **Context API** - State management for authentication
- **Vite** - Build tool and dev server

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Loader.jsx
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   ├── jobs/
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobList.jsx
│   │   │   └── JobFilter.jsx
│   │   └── dashboard/
│   │       ├── UserDashboard.jsx
│   │       └── AdminDashboard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── JobDetails.jsx
│   │   ├── ApplyJob.jsx
│   │   ├── Profile.jsx
│   │   └── Dashboard.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── routes/
│   │   └── ProtectedRoute.jsx
│   ├── services/
│   │   └── api.js
│   ├── data/
│   │   ├── jobsData.js
│   │   └── applicationsData.js
│   ├── utils/
│   │   └── constants.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔐 Demo Credentials

### Job Seeker
- **Email:** john.doe@example.com
- **Password:** password123
- **Role:** User

### Recruiter
- **Email:** jane.smith@techcorp.com
- **Password:** password123
- **Role:** Recruiter

### Administrator
- **Email:** admin@jobportal.com
- **Password:** admin123
- **Role:** Admin

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open automatically at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎨 Key Components

### AuthContext
Manages authentication state and provides authentication methods:
- `login()` - Mock login with validation
- `register()` - User registration
- `logout()` - Clear session
- `updateProfile()` - Update user information
- `hasRole()` - Check user role

### ProtectedRoute
Restricts access to authenticated users and role-based routes:
```jsx
<ProtectedRoute requiredRole="user">
  <ApplyJob />
</ProtectedRoute>
```

### JobList & JobFilter
Provides job search and filtering:
- Search by keyword
- Filter by location
- Filter by job type
- Filter by salary range

### UserDashboard
Displays user's job applications:
- Application statistics
- Sortable application table
- Status filtering
- Application links

### AdminDashboard
Administrative interface:
- System overview
- User management
- Job management
- Application management

## 💾 Data Storage

Application uses localStorage for persistent data:

```javascript
localStorage keys:
- jobPortal_user: User profile data
- jobPortal_token: Authentication token
- jobPortal_applications: User applications
- jobPortal_bookmarks: Bookmarked jobs (optional)
```

## 📝 Mock Data

All data is pre-loaded from:
- `src/data/jobsData.js` - 6 job listings
- `src/data/applicationsData.js` - 5 sample applications
- `src/utils/constants.js` - Mock users and system constants

## 🔄 API Structure

Axios is configured with a baseURL pointing to `http://localhost:5000/api`, but all API calls are intercepted and mock data is returned. To implement a real backend, simply update the API endpoints in the service files.

## 🎯 Core Features Explained

### 1. Authentication Flow
- Users must register or log in to apply for jobs
- Sessions persist across page refreshes
- Invalid credentials show appropriate error messages
- Role-based redirects after login

### 2. Job Application Process
1. Browse jobs on home page
2. Click "View Details" for job information
3. Click "Apply Now" to submit application
4. Fill out resume and cover letter
5. Submit application
6. View status in dashboard

### 3. Application Status Tracking
- **Applied** - Initial submission
- **Under Review** - HR reviewing application
- **Interview Scheduled** - Interview invitation sent
- **Accepted** - Job offer sent
- **Rejected** - Application rejected

### 4. Role-Based Views

**User Role:**
- Browse and apply for jobs
- Track applications
- Manage profile and resume

**Recruiter Role:**
- View recruiter dashboard
- Manage company profile
- Access job posting interface

**Admin Role:**
- System overview and statistics
- User management
- Job and application management
- System health monitoring

## 🚀 Future Enhancements

- Backend integration with real API
- Email notifications
- Advanced job recommendations
- Interview scheduling system
- Messaging system between recruiters and candidates
- Video resume upload
- Skill assessment tests
- Social login integration
- Multi-language support

## 📝 Code Comments

Every component, function, and hook includes comprehensive JSDoc comments explaining:
- Purpose and functionality
- Parameters and return values
- Usage examples
- Important notes

## 🎓 Learning Resources

This project demonstrates:
- React functional components and hooks
- Context API for state management
- React Router for client-side navigation
- Form handling and validation
- localStorage for persistence
- Responsive design with Tailwind CSS
- Component composition and reusability
- Professional code structure and organization

## 📄 License

This project is for educational purposes.

## 👨‍💻 Developer Notes

### File Naming Convention
- Components: PascalCase (e.g., `JobCard.jsx`)
- Pages: PascalCase (e.g., `Home.jsx`)
- Utilities: camelCase (e.g., `constants.js`)

### Styling Approach
- Tailwind CSS for utility classes
- Custom CSS classes in `index.css` for repeated patterns
- BEM-like naming for custom classes

### Performance Considerations
- Used `useMemo` for filtering operations
- Lazy loading ready for future optimization
- Efficient re-render management through Context

## 🐛 Known Limitations

1. **No Backend** - All data is mock and stored locally
2. **File Upload** - Resume upload is simulated, not actually stored
3. **Email** - No email notifications implemented
4. **Real-time** - No WebSocket or real-time updates
5. **Search** - Client-side search only

---

Built with ❤️ for academic evaluation and learning purposes.
