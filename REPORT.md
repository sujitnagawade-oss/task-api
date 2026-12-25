# Project Report

## What I built
A to-do API with add, view, update and delete. I also added login, pages, search and sorting.

## How I did it
I built it one step at a time and tested each step before moving on.
I kept the code in separate files so it is easy to read.

## Choices I made
- I stored tasks in an array because no database was needed.
- To find a task, the code checks the list one by one. This is fine for a small list.
- Each new task gets the next number as its ID.
- For the task list, I filter first, then sort, then cut it into pages.
- I used JWT tokens for login. A token works for 1 hour.

## What can be better
- Use a database so tasks are not lost.
- Store passwords in a safe, hashed form.
- Add automatic tests.