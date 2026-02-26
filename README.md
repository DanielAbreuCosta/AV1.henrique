# AV1 Node.js API Example

Minimal Express REST API implementing a "tasks" resource for the AV1 assignment.

Prerequisites
- Node.js (v18+ recommended)

Install and run (PowerShell):

```powershell
cd c:\Users\abreu_daniel\Documents\av1_web
npm install
npm test
npm start
```

API endpoints
- GET / -> health
- GET /tasks -> list tasks
- GET /tasks/:id -> get task
- POST /tasks -> create { title }
- PUT /tasks/:id -> update { title, completed }
- DELETE /tasks/:id -> delete
