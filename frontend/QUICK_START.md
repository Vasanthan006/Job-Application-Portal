# Quick Start Guide - Job Application Portal

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will automatically open at `http://localhost:3000`

## 🔑 Demo Login Credentials

### User Account (Job Seeker)
```
Email: john.doe@example.com
Password: password123
```
**Features:** Browse jobs, apply, track applications, manage profile

### Recruiter Account
```
Email: jane.smith@techcorp.com
Password: password123
```
**Features:** Recruiter dashboard, company profile, job posting interface

### Admin Account
```
Email: admin@jobportal.com
Password: admin123
```
**Features:** System overview, user/job/application management

## 🚀 What You Can Do

### As a Guest (No Login Required)
1. ✅ Browse job listings
2. ✅ View job details
3. ✅ Search and filter jobs
4. ✅ View company information

### As a Job Seeker (Login with john.doe@example.com)
1. ✅ View available jobs
2. ✅ Apply for jobs (with resume upload UI)
3. ✅ Track application status
4. ✅ View application history
5. ✅ Update profile and resume
6. ✅ Set up job alerts (UI)

### As a Recruiter (Login with jane.smith@techcorp.com)
1. ✅ Post new jobs
2. ✅ View applicants
3. ✅ Manage job listings
4. ✅ Recruiter dashboard
5. ✅ Update company profile

### As an Admin (Login with admin@jobportal.com)
1. ✅ View system statistics
2. ✅ Manage users
3. ✅ Monitor jobs
4. ✅ Oversee applications
5. ✅ System health status

## 🎯 Try These Scenarios

### Scenario 1: Browse & Apply for a Job
1. Home page shows 6 available jobs
2. Click "View Details" on any job
3. Click "Apply Now" button
4. Fill out the application form (note: login required)
5. Upload resume (simulated UI)
6. Submit application
7. Go to Dashboard to view status

### Scenario 2: Filter Jobs
1. Use the filter panel on home page
2. Search by job title: "React Developer"
3. Filter by location: "Remote"
4. Filter by salary: "$100K - $150K"
5. View filtered results

### Scenario 3: Track Applications
1. Login with job seeker credentials
2. Click "Dashboard" in navbar
3. View application statistics
4. Sort applications by date or status
5. Filter by application status
6. Click "View" to see application details

### Scenario 4: Admin Overview
1. Login with admin credentials
2. Go to Dashboard
3. View system statistics
4. Switch tabs to view Users, Jobs, Applications
5. See data management interface

## 📁 Project Files

```
Key files to explore:

Core Components:
- src/App.jsx                    Main routing
- src/context/AuthContext.jsx    Auth logic
- src/routes/ProtectedRoute.jsx  Route protection

Pages:
- src/pages/Home.jsx             Job listings
- src/pages/Dashboard.jsx        Role-based dashboards

Data:
- src/data/jobsData.js           6 sample jobs
- src/data/applicationsData.js   5 sample applications
- src/utils/constants.js         Config & demo users
```

## 🔧 Build Commands

```bash
# Development
npm run dev              # Start dev server with hot reload

# Production
npm run build           # Create optimized build
npm run preview         # Preview production build
```

## 📱 Responsive Design

The app works perfectly on:
- 📱 Mobile (iPhone, Android)
- 📱 Tablet (iPad, Android tablets)
- 💻 Desktop (1920x1080 and wider)

Try resizing your browser to see responsive behavior!

## 🎨 UI Highlights

- **Modern Design**: Clean, professional interface
- **Fast Performance**: Optimized with Vite
- **Smooth Animations**: Hover effects and transitions
- **Accessible**: WCAG compliant
- **Mobile-First**: Works great on all devices

## 🧪 Test Cases to Try

1. **Register a new account**
   - Go to Register page
   - Fill in all fields
   - Verify validation messages
   - Create account and auto-login

2. **Apply for a job**
   - Select a job
   - Click "Apply Now"
   - Fill out form (all fields required)
   - Upload resume file
   - Submit application

3. **Filter & Search**
   - Search: "Developer"
   - Filter: "Remote" location
   - Filter: "Full-time" type
   - See filtered results

4. **View Dashboard**
   - Login as job seeker
   - Check statistics
   - View applications table
   - Filter by status
   - Sort by date

5. **Update Profile**
   - Click Profile in navbar
   - Click "Edit Profile"
   - Update information
   - Upload resume
   - Save changes

## 💾 localStorage Data

When you login/register, these are stored locally:
```javascript
jobPortal_user       // User profile data
jobPortal_token      // Auth token
jobPortal_applications  // User's applications (mock)
```

To clear all data: Open DevTools Console → localStorage.clear()

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change port in vite.config.js |
| Module not found | Run `npm install` again |
| Styling not working | Clear browser cache (Ctrl+Shift+Del) |
| localStorage errors | Open DevTools Console and check errors |

## 📚 Learn More

Open and read these files for detailed information:

1. **README.md** - Full feature documentation
2. **IMPLEMENTATION_GUIDE.md** - Technical implementation details
3. **src/utils/constants.js** - App configuration
4. **Component files** - Each has extensive JSDoc comments

## 🎓 Educational Value

This project demonstrates:
- ✅ React 18 fundamentals
- ✅ Context API for state management
- ✅ React Router for navigation
- ✅ Form handling & validation
- ✅ Component composition
- ✅ Responsive design
- ✅ localStorage API usage
- ✅ Professional code structure

## 🚀 Next Steps

After exploring the current features:

1. **Backend Integration**: Connect to real API
2. **Database**: Add data persistence
3. **Advanced Features**: Email notifications, messaging, etc.
4. **Testing**: Add unit and E2E tests
5. **Deployment**: Deploy to Vercel or Netlify

## 📞 Files Reference

| Path | Purpose |
|------|---------|
| `src/App.jsx` | Main app with routes |
| `src/context/AuthContext.jsx` | Authentication logic |
| `src/pages/` | All page components |
| `src/components/` | Reusable components |
| `src/data/` | Mock data files |
| `src/utils/constants.js` | Configuration |
| `src/services/api.js` | API setup |

## ✨ Pro Tips

1. **Debug Auth**: Check localStorage in DevTools → Application → localStorage
2. **Test Filters**: Try different filter combinations
3. **Mock API**: All API calls return mock data
4. **Role Testing**: Try each role (User, Recruiter, Admin)
5. **Responsive**: Check mobile view by pressing F12

---

**You're all set! Start exploring the Job Application Portal! 🎉**

Questions? Check the comments in the code files - they're comprehensive!
