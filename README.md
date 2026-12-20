# SpotBack — Campus Lost & Found

SpotBack is a MERN application for reporting lost belongings and sharing photographs of items found around a campus. A student can browse, search and filter reports, update a report's status, and delete a report. FOUND reports require a real photograph; LOST reports display a category/title-matched illustration by default.

**Tagline:** Catch it. Click it. Return it.

## Features

- Create LOST and FOUND reports.
- Require a JPG, PNG or WebP photo (up to 5 MB) when creating a FOUND report.
- Upload photographs to Cloudinary; save the secure image URL and Cloudinary public ID in MongoDB.
- Display the uploaded photo on a report card. If no photo exists, display a built-in illustration that recognises common item names such as charger and book, then falls back to the selected category.
- Search reports by title, description or location.
- Filter by LOST/FOUND type, category and OPEN/CLAIMED/RESOLVED status.
- Update report status and delete reports (including the associated Cloudinary image, when configured).
- Paginate report results and show API/database health.
- Responsive React interface with SpotBack mascot branding.

## Technology

- MongoDB Atlas with Mongoose
- Node.js and Express
- React and Vite
- Zod request validation
- Multer in-memory uploads
- Cloudinary image hosting
- Helmet and CORS

## Project structure

```text
SpotBack/
  client/
    public/spotback-logo.png
    src/App.jsx
    src/App.css
    src/index.css
    src/main.jsx
    index.html
    package.json
    vite.config.js
    eslint.config.js
  server/
    src/config/database.js
    src/config/cloudinary.js
    src/controllers/itemController.js
    src/middleware/
    src/models/Item.js
    src/routes/itemRoutes.js
    src/validators/itemValidator.js
    src/app.js
    src/server.js
    tests/itemValidator.test.js
    package.json
    .env.example
  postman/SpotBack.postman_collection.json
  .gitignore
  package.json
  README.md
```

## Requirements

- Node.js 22.12.0 or newer
- npm
- A MongoDB Atlas connection string (or another MongoDB URI)
- A Cloudinary account for FOUND-item photo uploads

## Setup on Windows (VS Code Command Prompt)

### 1. Keep your existing environment file safe

This project archive intentionally does **not** contain a `.env` file.

If you already have `D:\findit-campus\server\.env`, keep it. Do not replace it with `.env.example`, and do not share its contents. It contains your MongoDB credentials.

If setting up a fresh copy, create `server\.env` by copying `server\.env.example` and enter your own values.

### 2. Configure the server environment

The server needs these variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_existing_mongodb_connection_string
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Keep the MongoDB URI you have already verified. Do not change the database name in the URI unless you intentionally want to use a different database. Cloudinary values are available in the Cloudinary Console. They are needed for photo uploads; the API can start without them, but an image upload will return a configuration error until they are set.

### 3. Install backend dependencies

Open a Command Prompt terminal:

```cmd
cd /d D:\findit-campus\server
npm install
```

### 4. Install frontend dependencies

Open a second Command Prompt terminal:

```cmd
cd /d D:\findit-campus\client
npm install
```

### 5. Start the backend

In the server terminal:

```cmd
npm run dev
```

Expected messages:

```text
MongoDB connected
SpotBack API listening on http://localhost:5000
```

### 6. Start the frontend

In the client terminal:

```cmd
npm run dev
```

Open the URL Vite prints, normally `http://localhost:5173/`.

### 7. Confirm API health

Open `http://localhost:5000/api/health`. A successful response includes:

```json
{
  "success": true,
  "message": "SpotBack API is running",
  "database": "connected"
}
```

## Test checklist

1. Create a LOST report named `USB Charger` in Electronics. The card should show the charger illustration.
2. Create a LOST report named `Physics Book` in Books. The card should show the book illustration.
3. Create a FOUND report and upload a JPG, PNG or WebP photo smaller than 5 MB.
4. Confirm the FOUND card displays the uploaded photograph.
5. Refresh the browser. The photograph should still display because it is hosted in Cloudinary.
6. Search for an item title and try the type/category/status filters.
7. Change an OPEN item to CLAIMED, then RESOLVED.
8. Delete a test report and verify that it disappears from the dashboard and MongoDB.
9. Run backend validation tests:

```cmd
cd /d D:\findit-campus\server
npm test
```

10. Build the production frontend:

```cmd
cd /d D:\findit-campus\client
npm run build
```

## Postman

Import `postman/SpotBack.postman_collection.json` into Postman. The collection includes health, list, create LOST, create FOUND (form-data with a local file), get-by-ID, update-status and delete requests. For the FOUND request, choose an actual image file in the `image` form-data row.

## Existing MongoDB records

The new `imageUrl` and `imagePublicId` fields are optional. Existing records without those fields remain readable and display a default illustration. No collection reset or manual migration is needed. The server continues to use the database specified by the existing `MONGODB_URI` in `server/.env`.

## Important current limitations

- The current MVP has no login, user accounts or ownership permissions. Status updates and deletion are not restricted to the original reporter. Do not expose this version publicly with sensitive data until authentication and authorization are implemented.
- Contact notes are public report text. Do not put private phone numbers or personal information there unless appropriate for your project rules.
- A photo is mandatory for new FOUND reports. Existing FOUND records without photos continue to display their category-based illustration.
- Cloudinary uploads require internet access and valid Cloudinary credentials.

## Code quality and GitHub

Before pushing to GitHub, verify `.gitignore` excludes `.env`, `node_modules` and build output. Commit `.env.example`, never the real `.env` file. Add your own screenshots and a short, truthful Code0 development log before final submission.
