# YourDOST Assignment Submission

A complete full-stack assignment solution featuring DSA problem solving, React frontend, and Node.js backend.

## 🚀 Live Demos

- **Frontend (User Directory)**: [https://yourdostassignment-lalita.vercel.app/](https://yourdostassignment-lalita.vercel.app/)
- **Backend (Todo API)**: [https://yourdostassignment-lalita.onrender.com/](https://yourdostassignment-lalita.onrender.com/)
- **DSA Solution**: [https://github.com/Lalita-gif3/Yourdostassignment_lalita/tree/master](https://github.com/Lalita-gif3/Yourdostassignment_lalita/tree/master)

## 📁 Project Structure

YourDostAssignment/
├── dsa/                    # DSA Problem Solution
│   └── second_largest.py
├── frontend/               # React User Directory App
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── App.js
│   └── package.json
└── backend/                # Node.js Todo API
    ├── server.js
    ├── package.json
    └── todos.json
```

---

# Part 1 – DSA Problem

## 🧠 Problem Statement
Given an array of integers, return the second largest unique number in the array. If it doesn't exist, return -1.

### Examples
Input: [3, 5, 2, 5, 6, 6, 1]
Output: 5

Input: [7, 7, 7]
Output: -1
```

## 🎯 Solution Approach

### Algorithm Strategy
1. **Remove Duplicates**: Convert array to set to eliminate duplicate values
2. **Early Exit**: If fewer than 2 unique numbers exist, return -1 immediately
3. **Single Pass Tracking**: Use two variables to track largest and second largest numbers
4. **Edge Case Handling**: Properly handle negative numbers, empty arrays, and single elements

### Time & Space Complexity
- **Time Complexity**: O(n) - Single pass through unique elements
- **Space Complexity**: O(n) - Storing unique elements in a set

### Code Implementation

def second_largest_unique(arr):
    """
    Find the second largest unique number in an array.
    
    Approach:
    1. Remove duplicates using set for O(1) lookups
    2. Handle edge cases with less than 2 unique numbers
    3. Use two-pointer technique to find largest and second largest in single pass
    4. Return second largest or -1 if not found
    
    Time Complexity: O(n)
    Space Complexity: O(n)
    
    Args:
        arr: List of integers
    
    Returns:
        int: Second largest unique number or -1 if it doesn't exist
    """
    # Remove duplicates - O(n) time
    unique_nums = set(arr)
    
    # Early exit for insufficient unique numbers
    if len(unique_nums) < 2:
        return -1

    # Initialize trackers
    first = second = float('-inf')
    
    # Single pass to find largest and second largest
    for num in unique_nums:
        if num > first:
            # New largest found, demote current largest to second
            second = first
            first = num
        elif first > num > second:
            # New second largest found
            second = num

    return second if second != float('-inf') else -1

# Comprehensive test cases
if __name__ == "__main__":
    test_cases = [
        [3, 5, 2, 5, 6, 6, 1],  # Expected: 5
        [7, 7, 7],               # Expected: -1
        [1, 2, 3, 4, 5],         # Expected: 4
        [5],                     # Expected: -1
        [10, 10, 9, 8],          # Expected: 9
        [-1, -2, -3],            # Expected: -2
        [],                      # Expected: -1
    ]
    
    for i, test_case in enumerate(test_cases):
        result = second_largest_unique(test_case)
        print(f"Test {i+1}: Input: {test_case} => Output: {result}")
```

### 🔍 Algorithm Walkthrough
**Example**: `[3, 5, 2, 5, 6, 6, 1]`
1. Remove duplicates: `{1, 2, 3, 5, 6}`
2. Initialize: `first = -∞`, `second = -∞`
3. Process numbers:
   - 1: `1 > -∞` → `first=1`, `second=-∞`
   - 2: `2 > 1` → `first=2`, `second=1`
   - 3: `3 > 2` → `first=3`, `second=2`
   - 5: `5 > 3` → `first=5`, `second=3`
   - 6: `6 > 5` → `first=6`, `second=5`
4. Return: `5`

---

# Part 2 – Frontend Task

## 👥 User Directory Table

A responsive React application that fetches and displays user data with advanced filtering and sorting capabilities.

### 🌐 Live Application
**[https://yourdostassignment-lalita.vercel.app/](https://yourdostassignment-lalita.vercel.app/)**

## 🎯 Implementation Approach

### Architecture Design
1. **Component-Based Structure**: Modular React components for reusability
2. **Custom Hooks**: Separated data fetching logic using `useUsers` hook
3. **State Management**: React hooks for local state management
4. **Responsive Design**: Mobile-first CSS with media queries

### Key Features Implementation

#### 🔍 Search Functionality
```javascript
// Real-time search across name and email
const filteredUsers = users.filter(user => 
  user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.email.toLowerCase().includes(searchTerm.toLowerCase())
);
```

#### 📊 Sorting Mechanism
```javascript
// Multi-column sorting with direction toggle
const handleSort = (key) => {
  setSortConfig(prevConfig => ({
    key,
    direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
  }));
};
```

#### 📄 Pagination System
```javascript
// API pagination handling
const fetchUsers = async (page = 1) => {
  const response = await fetch(`https://reqres.in/api/users?page=${page}`);
  const data = await response.json();
  setUsers(data.data);
  setTotalPages(data.total_pages);
};
```

#### 📱 Responsive Design Strategy
- **Mobile (< 768px)**: Stacked layout, horizontal table scrolling
- **Tablet (768px - 1024px)**: Adapted controls, optimized spacing
- **Desktop (> 1024px)**: Full feature set with side-by-side controls

### 🛠️ Technologies Used
- **React 18** - Component-based UI library
- **CSS3** - Flexbox & Grid for responsive layouts
- **HTML5** - Semantic markup
- **ReqRes API** - External user data source

### 🚀 Local Development
```bash
# Clone repository
git clone https://github.com/Lalita-gif3/Yourdostassignment_lalita.git
cd Yourdostassignment_lalita/frontend

# Install dependencies
npm install

# Start development server
npm start

# Application runs on http://localhost:3000
```

### 📦 Build for Production
```bash
npm run build
```

---

# Part 3 – Backend Task

## ✅ Simple To-Do CRUD API

A RESTful API for managing todo items with complete CRUD operations and input validation.

### 🌐 Live API
**[https://yourdostassignment-lalita.onrender.com/](https://yourdostassignment-lalita.onrender.com/)**

## 🎯 Implementation Approach

### Architecture Design
1. **RESTful Principles**: Standard HTTP methods and status codes
2. **Middleware Stack**: Express middleware for security, CORS, and validation
3. **File-Based Storage**: JSON file as persistent storage
4. **Error Handling**: Comprehensive error handling with meaningful messages

### 🔧 API Endpoints

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| GET | `/` | Health check | 200 |
| GET | `/docs` | API documentation | 200 |
| GET | `/todos` | Get all todos | 200 |
| GET | `/todos/:id` | Get single todo | 200, 404 |
| POST | `/todos` | Create new todo | 201, 400 |
| PUT | `/todos/:id` | Update todo | 200, 400, 404 |
| DELETE | `/todos/:id` | Delete todo | 200, 404 |

### 🛡️ Input Validation System
```javascript
const validateTodo = (req, res, next) => {
  const { title, description, completed } = req.body;
  
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Title is required and must be a non-empty string'
    });
  }
  
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({
      success: false,
      error: 'Completed must be a boolean'
    });
  }
  
  next();
};
```

### 💾 Data Storage Strategy
```javascript
// JSON file-based storage with automatic initialization
const readTodosFromFile = async () => {
  try {
    const data = await fs.readFile(TODOS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Auto-create file if doesn't exist
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};
```

### 🛠️ Technologies Used
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Render** - Deployment platform

### 🚀 Local Development
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Or start production server
npm start

# API runs on http://localhost:5000
```

### 📝 API Usage Examples

#### Create a Todo
```bash
curl -X POST https://yourdostassignment-lalita.onrender.com/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Node.js",
    "description": "Study Express framework",
    "completed": false
  }'
```

#### Get All Todos
```bash
curl https://yourdostassignment-lalita.onrender.com/todos
```

#### Update a Todo
```bash
curl -X PUT https://yourdostassignment-lalita.onrender.com/todos/1737888800000 \
  -H "Content-Type: application/json" \
  -d '{"completed": true, "title": "Updated title"}'
```

#### Delete a Todo
```bash
curl -X DELETE https://yourdostassignment-lalita.onrender.com/todos/1737888800000
```

#### API Documentation
```bash
curl https://yourdostassignment-lalita.onrender.com/docs
```

---

## 🎯 Bonus Features Implemented

### ✅ Frontend Bonus Features
- **Loading Spinner**: Visual feedback during API calls
- **Mobile Responsive**: Optimized for all screen sizes
- **Error Handling**: Graceful error states with fallback data
- **Live Deployment**: Deployed on Vercel with continuous deployment

### ✅ Backend Bonus Features  
- **Input Validation**: Comprehensive validation for all endpoints
- **Completed Field**: Boolean field with proper validation
- **Security Headers**: Helmet.js for security best practices
- **API Documentation**: Self-documenting `/docs` endpoint
- **Live Deployment**: Deployed on Render with automatic builds

### ✅ DSA Bonus Features
- **Optimal Complexity**: O(n) time complexity solution
- **Comprehensive Testing**: Multiple test cases covering edge cases
- **Clean Code**: Well-documented with clear variable names

---

## 🚀 Deployment Details

### Frontend Deployment (Vercel)
1. **Platform**: Vercel
2. **URL**: [https://yourdostassignment-lalita.vercel.app/](https://yourdostassignment-lalita.vercel.app/)
3. **Process**: Automatic deployment on git push to main branch
4. **Features**: 
   - Zero-configuration deployment
   - Automatic SSL certificate
   - Global CDN distribution

### Backend Deployment (Render)
1. **Platform**: Render
2. **URL**: [https://yourdostassignment-lalita.onrender.com/](https://yourdostassignment-lalita.onrender.com/)
3. **Process**: 
   - Connected GitHub repository
   - Automatic builds on git push
   - Root directory: `backend`
4. **Features**:
   - Free tier with 750 hours/month
   - Automatic SSL
   - Custom domain support

---

## 🧪 Testing Results

### DSA Solution Testing
All test cases pass successfully:
- ✅ Normal case with duplicates: `[3,5,2,5,6,6,1]` → `5`
- ✅ All duplicates: `[7,7,7]` → `-1`
- ✅ Sorted array: `[1,2,3,4,5]` → `4`
- ✅ Single element: `[5]` → `-1`
- ✅ Negative numbers: `[-1,-2,-3]` → `-2`
- ✅ Empty array: `[]` → `-1`

### API Testing
All endpoints tested and verified:
- ✅ Health check: `GET /` → 200 OK
- ✅ Documentation: `GET /docs` → 200 OK
- ✅ Create todo: `POST /todos` → 201 Created
- ✅ Get todos: `GET /todos` → 200 OK
- ✅ Update todo: `PUT /todos/:id` → 200 OK
- ✅ Delete todo: `DELETE /todos/:id` → 200 OK
- ✅ Input validation: Proper 400 errors for invalid data

### Frontend Testing
- ✅ Data fetching and display
- ✅ Search functionality
- ✅ Sorting on all columns
- ✅ Pagination working
- ✅ Filter by email domain
- ✅ Mobile responsive design
- ✅ Error handling

---

## 🏗️ Project Challenges & Solutions

### DSA Challenge: Optimal Solution
**Challenge**: Find second largest with better than O(n²) complexity  
**Solution**: Used set for O(1) lookups and single pass O(n) algorithm

### Frontend Challenge: API Reliability  
**Challenge**: ReqRes API sometimes returns errors  
**Solution**: Implemented fallback mock data and proper error handling

### Backend Challenge: Stateless Deployment
**Challenge**: File storage on ephemeral cloud environment  
**Solution**: JSON file storage with automatic initialization

---

## 👨‍💻 Author

**Lalita**  
- GitHub: [@Lalita-gif3](https://github.com/Lalita-gif3)
- Assignment Repository: [Yourdostassignment_lalita](https://github.com/Lalita-gif3/Yourdostassignment_lalita)

---

## 📄 License

This project is created as part of the YourDOST assignment submission. All code is open source and available for review.

---

## 🔗 Quick Links

- **[Live Frontend](https://yourdostassignment-lalita.vercel.app/)** - User Directory Application
- **[Live Backend](https://yourdostassignment-lalita.onrender.com/)** - Todo API
- **[API Documentation](https://yourdostassignment-lalita.onrender.com/docs)** - Backend API Docs
- **[GitHub Repository](https://github.com/Lalita-gif3/Yourdostassignment_lalita)** - Source Code
- **[DSA Solution](https://github.com/Lalita-gif3/Yourdostassignment_lalita/tree/master/dsa)** - Algorithm Implementation
