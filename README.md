# Event Catalog App

This project is a simple full-stack app that connects a Flask backend to a static frontend using JavaScript fetch requests. Users can view a list of events and add new ones through a form.

## Features
- Flask API with GET and POST routes
- Events stored in a Python list
- Frontend fetches data from the backend
- New events show up on the page without reloading
- All backend tests pass

## Tech Used
- Python
- Flask
- Flask-CORS
- HTML, CSS, JavaScript
- Pytest

## Running the App

Start the backend server:
```bash
python server.py
Open the frontend:
client/index.html
API Routes
GET / – returns a welcome message
GET /events – returns all events
POST /events – adds a new event (requires a title)
Running Tests
pytest
All tests should pass.