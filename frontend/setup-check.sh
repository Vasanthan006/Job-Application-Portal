#!/bin/bash
# Job Application Portal - Setup & Verification Script

echo "==========================================="
echo "Job Application Portal - Setup Assistant"
echo "==========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Checking project structure${NC}"
echo ""

# Check main directories
if [ -d "src" ]; then
    echo -e "${GREEN}✓${NC} src/ directory found"
else
    echo -e "Missing src/ directory"
fi

if [ -d "public" ]; then
    echo -e "${GREEN}✓${NC} public/ directory found"
else
    echo -e "Missing public/ directory"
fi

# Check key files
echo ""
echo -e "${BLUE}Step 2: Checking configuration files${NC}"
echo ""

files=("package.json" "vite.config.js" "tailwind.config.js" "postcss.config.js")

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file found"
    else
        echo "✗ $file missing"
    fi
done

# Check source files
echo ""
echo -e "${BLUE}Step 3: Checking source files${NC}"
echo ""

src_files=(
    "src/App.jsx"
    "src/main.jsx"
    "src/index.css"
    "src/context/AuthContext.jsx"
    "src/routes/ProtectedRoute.jsx"
    "src/services/api.js"
    "src/data/jobsData.js"
    "src/data/applicationsData.js"
    "src/utils/constants.js"
)

for file in "${src_files[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file found"
    else
        echo "✗ $file missing"
    fi
done

# Check pages
echo ""
echo -e "${BLUE}Step 4: Checking page files${NC}"
echo ""

pages=("Home" "Login" "Register" "JobDetails" "ApplyJob" "Profile" "Dashboard")

for page in "${pages[@]}"; do
    if [ -f "src/pages/${page}.jsx" ]; then
        echo -e "${GREEN}✓${NC} pages/${page}.jsx found"
    else
        echo "✗ pages/${page}.jsx missing"
    fi
done

# Check components
echo ""
echo -e "${BLUE}Step 5: Checking component files${NC}"
echo ""

components=(
    "common/Navbar"
    "common/Footer"
    "common/Loader"
    "auth/LoginForm"
    "auth/RegisterForm"
    "jobs/JobCard"
    "jobs/JobList"
    "jobs/JobFilter"
    "dashboard/UserDashboard"
    "dashboard/AdminDashboard"
)

for component in "${components[@]}"; do
    if [ -f "src/components/${component}.jsx" ]; then
        echo -e "${GREEN}✓${NC} components/${component}.jsx found"
    else
        echo "✗ components/${component}.jsx missing"
    fi
done

# Check documentation
echo ""
echo -e "${BLUE}Step 6: Checking documentation${NC}"
echo ""

docs=("README.md" "QUICK_START.md" "IMPLEMENTATION_GUIDE.md" "PROJECT_COMPLETION.md")

for doc in "${docs[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✓${NC} $doc found"
    else
        echo "✗ $doc missing"
    fi
done

echo ""
echo -e "${BLUE}Setup verification complete!${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Run: npm install"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo -e "${YELLOW}Demo Credentials:${NC}"
echo "User: john.doe@example.com / password123"
echo "Admin: admin@jobportal.com / admin123"
echo ""
