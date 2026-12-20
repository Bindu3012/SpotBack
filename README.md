# SpotBack 

SpotBack is a campus Lost & Found web application built using the MERN stack. It provides a simple way for students to report belongings they've lost, post items they've found, and browse reports shared by others on campus.

The idea behind SpotBack is simple: make it easier for lost belongings to find their way back to their owners.

## What can you do with SpotBack?

- Report an item as LOST or FOUND.
- Upload photographs when reporting found items.
- Browse recently reported items with their descriptions and locations.
- Search reports by title, description or location.
- Filter reports by type, category and status.
- Update an item's status from OPEN to CLAIMED or RESOLVED.
- Delete reports when they are no longer needed.
- Browse reports across multiple pages.

For FOUND reports, a photograph is required. Uploaded images are stored in Cloudinary, while their URLs and public IDs are saved in MongoDB. Reports without photographs can display category-based illustrations instead.

## Built With

SpotBack uses the MERN stack, along with a few additional tools for validation and image handling.

| Technology | How it is used |
|---|---|
| React | Building the user interface |
| Vite | Frontend development and build |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Storing item reports |
| Mongoose | MongoDB object modelling |
| Cloudinary | Image storage |
| Multer | Handling image uploads |
| Zod | Validating API requests |
| Helmet | Setting security-related HTTP headers |
| CORS | Configuring cross-origin requests |

## Project Structure

The project is organised into two main parts: `client` for the frontend and `server` for the backend.

```text
SpotBack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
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
│   └── package.json
│
├── postman/
│   └── SpotBack.postman_collection.json
│
├── package.json
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to run SpotBack locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 22.12.0 or later
- npm
- MongoDB connection string
- Cloudinary account for image uploads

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

Create a `.env` file inside the `server` directory using the provided `.env.example` file.

Add your own configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Keep your credentials private. Never commit your actual `.env` file to GitHub.

### 4. Run the application

Start the backend:

```bash
npm run dev:server
```

Start the frontend in a separate terminal:

```bash
npm run dev:client
```

Once both are running, open:

**http://localhost:5173**

The backend runs on port `5000` by default.

### 5. Check the backend

Visit:

`http://localhost:5000/api/health`

The health endpoint returns the API status and database connection status.

## API Endpoints

The backend exposes REST endpoints for managing item reports.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API and database health |
| GET | `/api/items` | Get all item reports |
| GET | `/api/items/:id` | Get a report by ID |
| POST | `/api/items` | Create a new report |
| PATCH | `/api/items/:id/status` | Update report status |
| DELETE | `/api/items/:id` | Delete a report |

The item listing endpoint also supports search, filtering and pagination.

## Screenshots

Here are some screenshots of the application.

### Homepage

![SpotBack Homepage](screenshots/homepage.png)

### Lost and Found Reports

![Lost and Found Items](screenshots/items-list.png)


## Testing

I used Vitest for the existing backend validation tests.

To run the tests:

```bash
cd server
npm test
```

The current test suite contains five tests in `tests/itemValidator.test.js`.

**Latest reported test run:**

- Test files passed: 1
- Tests passed: 5
- Tests failed: 0

The tests cover valid LOST and FOUND reports, invalid titles, default pagination values and unsupported item statuses.

The frontend can also be built using:

```bash
cd client
npm run build
```

Controller, route, database integration, Cloudinary and frontend automated tests are not currently included.

## Development with Code0

During development, I used Code0 in Visual Studio Code to explore the codebase, understand different parts of the application and review areas that needed improvement.

I worked through five analysis and review activities:

1. **Project architecture:** Explored the folder structure and understood how the frontend, backend and database fit together.
2. **Frontend review:** Examined React components, form handling, state management and API communication.
3. **Backend review:** Traced API routes, controller functions, request validation and error handling.
4. **Database and image storage:** Reviewed MongoDB operations, Mongoose schemas and Cloudinary integration.
5. **Testing and debugging:** Examined the existing test suite, reviewed test results and identified missing test coverage.

These activities helped me become more familiar with the codebase and understand how the different parts of SpotBack work together.

For details, see [AI-Assisted Development Experience](docs/AI_ASSISTED_DEVELOPMENT.md).

## Known Limitations

This is an MVP, so there are still areas that can be improved.

- User authentication and authorization are not implemented.
- Item management is not restricted to the original reporter.
- Contact notes are visible in public reports.
- FOUND reports require an uploaded photograph.
- Cloudinary image uploads depend on valid credentials and an internet connection.

## What's Next?

Some improvements I would like to work on include:

- Adding user registration and login.
- Introducing user-specific report management.
- Improving automated API and frontend testing.
- Adding more features to make campus item recovery easier.

---

**Repository:** [SpotBack on GitHub](https://github.com/Bindu3012/SpotBack)
