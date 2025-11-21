React + ASP.NET Core Minimal API

A lightweight task-tracking frontend built with React (Vite) and connected to a C# ASP.NET Core Minimal API.
This project demonstrates modern frontend development, clean API integration, component architecture, and automated testing.

🚀 Features

Fetch tasks from backend (GET /tasks)

Create new tasks (POST /tasks)

Mark tasks as complete (PUT /tasks/{id}/complete)

Delete tasks (DELETE /tasks/{id})

Responsive two-panel layout

Error handling + form validation

Unit tests with Vitest + React Testing Library

Tech Stack...

Frontend

React (Vite)

Axios

JavaScript (ESM)

Vitest + RTL

Custom CSS

Backend (separate project)

.NET 8 Minimal API

In-memory repository

Swagger for API inspection

📦 Project Structure
src/
  api/
    tasksApi.js
  components/
    Layout.jsx
    TaskForm.jsx
    TaskItem.jsx
    TaskList.jsx
  __tests__/
    TaskList.test.jsx
  App.jsx
  App.css
  main.jsx
  index.css
  testSetup.js
.env.local
vite.config.js
vitest.config.mts
README.md

🔌 Configuration

Create a .env.local file in the project root:

VITE_API_BASE_URL=http://localhost:5159


Port should match your ASP.NET backend.

▶️ Running the Project
1. Start the backend
cd "Project 2/TaskTrackerAWS/TaskTracker.Api"
dotnet run


API should print:

Now listening on: http://localhost:PORTNUMBERHERE


Keep this running.

2. Start the frontend
cd task-tracker-frontend
npm install
npm run dev


Visit:

http://localhost:PORTNUMBER

🧪 Testing

Run the unit tests:

npm test


Includes tests for:

Rendering task list

Behaviour when zero tasks exist

Basic UI output (RTL)

🌱 Future Improvements...

Persist tasks with SQL or MongoDB

Add due dates, filtering, and sorting

Add edit/update task fields

Deploy frontend (Netlify/Vercel)

Deploy backend (AWS Elastic Beanstalk / Azure App Service)

🎯 Purpose...

This project is part of a 5-project software engineering portfolio exploring:

Frontend architecture

RESTful API communication

State management with React hooks

Automated frontend testing

Integration with a real backend service
