# SpotBack – Campus Lost & Found

**Tagline:** Catch it. Click it. Return it.

SpotBack is a MERN-based campus Lost & Found application that helps students report lost belongings, share found items with photographs, and browse reports to help belongings find their owners.

## Features

- Create LOST and FOUND item reports.
- Upload photos for FOUND reports using Cloudinary.
- Display item images or category-based illustrations.
- Search reports by title, description and location.
- Filter by item type, category and status.
- Update item status: OPEN, CLAIMED or RESOLVED.
- Delete reports and associated Cloudinary images.
- Paginated item listings.
- Responsive React interface.
- Backend and database health check.

## Technology Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Node.js + Express | Backend and REST APIs |
| MongoDB + Mongoose | Database |
| Cloudinary | Image storage |
| Multer | Image upload handling |
| Zod | Request validation |
| Helmet + CORS | Backend security and cross-origin configuration |

## Project Structure

```text
SpotBack/
├── client/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── postman/
│   └── SpotBack.postman_collection.json
├── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

**Requirements:** Node.js 22.12.0 or newer, npm, MongoDB and a Cloudinary account for image uploads.

### 1. Clone the repository

```bash
git clone https://github.com/Bindu3012/SpotBack.git
cd SpotBack
```

### 2. Install dependencies

```bash
npm install
npm run install:all
```

### 3. Configure environment variables

Create `server/.env` using `server/.env.example`.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Never commit your actual `.env` file or expose credentials.

### 4. Start the backend

```bash
npm run dev:server
```

### 5. Start the frontend

Open another terminal:

```bash
npm run dev:client
```

Open `http://localhost:5173` in your browser.

### 6. Verify backend health

Open:

`http://localhost:5000/api/health`

A successful response confirms that the API is running and MongoDB is connected.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and database health |
| GET | `/api/items` | Retrieve all reports |
| GET | `/api/items/:id` | Retrieve a specific report |
| POST | `/api/items` | Create a report |
| PATCH | `/api/items/:id/status` | Update report status |
| DELETE | `/api/items/:id` | Delete a report |

## Application Screenshots

### Homepage
![SpotBack Homepage](screenshots/homepage.png)

### Lost and Found Items
![Items Listing](screenshots/items-list.png)

### How It Works
![How It Works](screenshots/how-it-works.png)

### Backend Health Check
![Backend Health](screenshots/backend-health.png)

### GET API Response
![GET API Response](screenshots/api-get-items.png)

## Testing

**Framework:** Vitest

Run backend tests:

```bash
cd server
npm test
```

**Existing test results:**

- Test files passed: 1
- Tests passed: 5
- Tests failed: 0

The existing tests cover:
- Valid LOST report validation.
- Invalid title validation.
- Valid FOUND report validation.
- Default pagination values.
- Unsupported status validation.

Build the frontend:

```bash
cd client
npm run build
```

## AI-Assisted Development – Code0

Used Code0, an AI coding assistant integrated into Visual Studio Code, for five development analysis and review activities.

| Activity | Description |
|---|---|
| 1. Project Architecture | Reviewed project structure and MERN architecture. |
| 2. React Frontend | Analysed components, forms, state management and API integration. |
| 3. Backend API | Reviewed Express routes, controllers, validation and error handling. |
| 4. Database and Cloudinary | Analysed MongoDB CRUD operations and image storage integration. |
| 5. Testing and Debugging | Reviewed existing tests, identified coverage gaps and examined edge cases. |

**Outcome:** Improved understanding of the codebase, application workflows, API integration, database operations and testing.

All five existing backend validator tests passed during the reported test run.

## Current Limitations

- Authentication and user-specific permissions are not implemented.
- Contact notes are visible in public reports.
- FOUND reports require an image.
- Cloudinary uploads require valid credentials and internet access.

## Future Improvements

- Add user authentication and authorization.
- Introduce automated API integration tests.
- Add frontend component tests.
- Improve reporting and search functionality.

---

**GitHub Repository:** https://github.com/Bindu3012/SpotBack
