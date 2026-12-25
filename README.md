# Task API

This is a small API to manage a to-do list. You can add, see, update and delete tasks.
I made it with Node.js and Express. Tasks are kept in memory, so they are removed when the server stops.

## How to run

1. Run: npm install
2. Run: npm start
3. The server starts at http://localhost:3000

## Login

You need to log in to add, update or delete a task.

- Admin: username admin, password admin123 (can do everything)
- User: username user, password user123 (cannot delete)

Send POST /login with this body:

    { "username": "admin", "password": "admin123" }

You will get a token:

    { "token": "your-token" }

Add it to your request as a header:

    Authorization: Bearer your-token

## What you can do

- GET /tasks : see all tasks
- GET /tasks/1 : see one task
- POST /tasks : add a task (login needed)
- PUT /tasks/1 : update a task (login needed)
- DELETE /tasks/1 : delete a task (admin only)

## Example

Send POST /tasks with this body (title and description are required):

    { "title": "Learn Express", "description": "Build a REST API" }

You will get:

    { "id": 1, "title": "Learn Express", "description": "Build a REST API", "completed": false }

PUT uses the same kind of body. You can also send "completed": true.

GET /tasks/1 gives back that one task. DELETE /tasks/1 gives back an empty response.

## Pages, search and sorting

Example: GET /tasks?page=1&limit=5&sort=title&order=desc

You will get:

    { "page": 1, "limit": 5, "total": 1, "data": [ ...tasks ] }

You can also use completed=true or search=express.

## Status codes

- 200: success
- 201: task added
- 204: task deleted
- 400: something is wrong in your request
- 401: you are not logged in
- 403: you are not allowed to do this
- 404: not found
- 500: server problem

## How to test

Open Postman, choose the method, enter the URL and press Send.
For POST and PUT, choose Body, then raw, then JSON.

With curl:

    curl http://localhost:3000/tasks