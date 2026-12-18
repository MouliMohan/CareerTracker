# CareerTrack – Job Application Management System

CareerTrack is a MERN stack web application that helps users organize, track, and manage their job applications in one place.

## Features

- Add, edit, view, and delete job applications.
- Track application statuses: Wishlist, Applied, Interview, Offer, and Closed.
- Search applications by company and job role.
- Filter applications by status and job type.
- Sort applications.
- Dashboard statistics for application tracking.
- Doughnut and bar charts for status distribution.
- Pagination for application records.
- Export application records to CSV.
- Form validation and error handling.
- Prevent duplicate applications.
- Validate applied, interview, and follow-up dates.

## Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- Chart.js
- react Chart.js 2
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension
- Postman

## Project Structure

```text
CareerTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/mouli825/CareerTracker.git
cd CareerTracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | Check API health |

## Architecture

CareerTrack follows a client-server architecture.

1. React provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes requests to the appropriate controllers.
4. Mongoose communicates with MongoDB.
5. The backend returns responses to the frontend.

## AI-Assisted Development

AI tools were used as development assistance for understanding concepts, debugging errors, improving code structure, and learning implementation approaches. The implementation and testing process involved reviewing and verifying the generated suggestions.

## Code0 Development Experience

Code0 was used as an AI-assisted development tool during the development and quality review of CareerTrack. Its suggestions were reviewed, independently verified, and selectively implemented.

### Activity 1: Project Architecture Analysis

- **Task:** Asked Code0 to analyze the existing MERN project architecture and explain the frontend-to-backend data flow.
- **How Code0 helped:** Identified the responsibilities of React components, Axios services, Express routes, controllers, Mongoose models, and MongoDB.
- **Independent verification:** Reviewed the actual project files and traced the job application creation workflow.
- **Outcome:** Improved understanding of the application architecture and data flow.

### Activity 2: Backend Security and Code Quality Review

- **Task:** Asked Code0 to review backend APIs, validation, duplicate prevention, and error handling.
- **How Code0 helped:** Identified issues involving regex matching, partial update duplicate checks, invalid dates, error responses, and job URL validation.
- **Independent verification:** Reproduced relevant cases using Postman and checked the API responses.
- **Outcome:** Improved duplicate detection, date validation, URL validation, and backend error handling. Verified successful and unsuccessful API responses.

### Activity 3: Frontend Code Quality Review

- **Task:** Asked Code0 to review React components, dashboard state management, forms, pagination, CSV export, and API configuration.
- **How Code0 helped:** Identified issues involving nested buttons, stale pagination, salary formatting, CSV formula injection, loading behavior, table headers, edit form state, and hard-coded API URLs.
- **Independent verification:** Reviewed the affected source files, implemented the selected fixes, and tested the main frontend workflows in the browser.
- **Outcome:** Improved dashboard reliability, form consistency, CSV export safety, and frontend maintainability.

**Overall Experience:** Code0 helped identify potential defects and provided implementation suggestions. All selected changes were reviewed and tested by me before being committed to the GitHub repository.

## Screenshots

### Dashboard
![Dashboard](Screenshots/Dashboard.png)

### Applications
![Applications](Screenshots/application.png)

### Application Form
![Application Form](Screenshots/application-form.png)

### Application Details
![Application Details](Screenshots/application-details.png)

## Future Improvements

- User authentication and individual application accounts.
- Deployment for public access.
- Additional dashboard insights and reminders.

## Author

**Mohan Mouli**

GitHub: https://github.com/mouli825
