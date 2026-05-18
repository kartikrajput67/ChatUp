# ChatUp - Full-Stack RESTful Messaging Web App

A clean and efficient full-stack messaging application designed with a RESTful architecture. This project demonstrates backend development fundamentals, including CRUD operations, database modeling, and server-side rendering.

## 🚀 Features
- **Full CRUD Functionality:** Users can create new chats, view all messages, edit existing texts, and delete conversations.
- **RESTful Routing:** Structured using standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).
- **Data Validation:** Utilizes Mongoose schemas with built-in validation rules for reliable data handling.
- **Dynamic Views:** Powered by EJS (Embedded JavaScript) for seamless server-side rendering.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose (NoSQL)
- **Frontend/Templating:** EJS, HTML, CSS
- **Middleware:** `method-override` (for handling PUT/DELETE requests via forms), `express.urlencoded`

## 💻 Getting Started

Follow these steps to get the project running locally on your machine:

### Prerequisites
Make sure you have Node.js and MongoDB installed and running on your local system.

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/kartikrajput67/ChatUp.git](https://github.com/kartikrajput67/ChatUp.git)
   cd ChatUp
Install dependencies:

Bash
npm install
Seed the database (Optional):
To populate your MongoDB with some initial test chat data, run the initialization script:

Bash
node init.js
Start the server:

Bash
node index.js
Open the app:
Navigate to http://localhost:8080 in your web browser.

📁 Project Structure
index.js - Main application entry point and server setup.

init.js - Database seeding script.

Models/ - Database schemas and models (Mongoose configuration).

views/ - EJS templates for the user interface (Index, New, Edit pages).

public/ - Static assets like CSS styles and client-side scripts
