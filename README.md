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
- React Chart.js 2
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

*This section will be updated with 3–5 genuine Code0 activities, including the task performed, how Code0 helped, independent verification, and the outcome.*

## Screenshots

Screenshots of the application will be added here.

## Future Improvements

- User authentication and individual application accounts.
- Deployment for public access.
- Additional dashboard insights and reminders.

## Author

**Mohan Mouli**

GitHub: https://github.com/mouli825
