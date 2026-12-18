# StayFinder

**Web Programming project, Phase 1 + Phase 2. Faculty of Computers and Data Science, Alexandria University, Fall 2026.**

StayFinder is a website for finding a place to stay in Egypt. Visitors browse hotels, resorts, villas, apartments and guesthouses, filter them by place, type and price, open one to see its details, and send a booking request with their dates. There is no payment and no account: a booking is a request saved in the database. Stays are added, edited and deleted from the Manage page.

## Team members

### Front-End group (3 members)

| # | Full name | Student ID | Main contribution |
|---|---|---|---|
| 1 | Ahmed Nabil Morsy Mahmoud | 2406246516 | Landing page from the Figma design, light and dark themes, stay cards and reviews from the API (`index.html`, `landing.css`, `base.css`, `landing.js`, `theme.js`) |
| 2 | Ahmed Mohamed Farouk Allam Mahmoud | 2406242254 | Stays listing with search and filters, and the Manage page: add, edit and delete stays (`stays.html`, `stays.js`, `manage-stays.html`, `manage-stays.js`) |
| 3 | AbdelRahman Ahmed Mahmoud Hassouna Ali | 2406243354 | Stay details page, booking form with validation, booking requests page, shared helpers and layout (`stay-details.html`, `stay-details.js`, `booking.html`, `booking.js`, `booking-requests.html`, `booking-requests.js`, `api.js`, `ui.js`, `app.css`) |

### Back-End group (4 members)

| # | Full name | Student ID | Main contribution |
|---|---|---|---|
| 4 | Hossam Samir Abdelati | 2406243365 | Project setup and running (`package.json`, `.env.example`, `.gitignore`), starting data and seed (`data.js`, `seed.js`), and the README (`README.md`) |
| 5 | Ahmed Mohamed Farouk Mohamed | 2406243147 | Database: connection and Mongoose models with their rules (`config/db.js`, `models/`) |
| 6 | AbdelRahman Mostafa Rashad | 2406249898 | Stays API: all stays routes, filters and the id check (`server.js`, stays routes) |
| 7 | Ahmed Elsayed Mohamed Morsy | 2406247507 | Booking requests and reviews routes, error handling and middleware, and API testing (`server.js`, booking and reviews routes, error handler) |

## Tech stack

- **Front-end:** HTML5, CSS3 and plain JavaScript. No frameworks and no templates.
- **Back-end:** Node.js, Express 5, MongoDB with Mongoose 9. `dotenv` reads the settings and `nodemon` restarts the server while we work.

## How to run

**1. Install** [Node.js](https://nodejs.org) (version 20.19 or newer) and [MongoDB Community Server](https://www.mongodb.com/try/download/community), and make sure MongoDB is running. A free MongoDB Atlas database also works.

**2. Environment variables (optional).** The project works without this step if MongoDB runs on your computer. To change a value, copy `backend/.env.example` to `backend/.env`:

| Variable | Meaning | Value used if there is no `.env` |
|---|---|---|
| `PORT` | Port of the website and the API | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/stayfinder` |

**3. Run these commands from the `backend` folder:**

```bash
cd backend
npm install
npm run seed
npm run dev
```

**4. Open <http://localhost:3000>.** Express sends the pages of the `frontend` folder too, so there is only one server. Don't open the HTML files with a double click: they need the server to get their data.

`npm run seed` can be repeated. It updates the 12 starting stays instead of adding them twice, and keeps the stays and booking requests that were added later.

Add `?theme=dark` or `?theme=light` to any page address to open it in that theme.

## Project structure

```
StayFinder/
├── backend/
│   ├── server.js            Express app: API routes + error handling
│   ├── config/db.js         settings and MongoDB connection
│   ├── models/              Stay.js, BookingRequest.js, Review.js
│   ├── data.js              12 stays and 8 sample reviews
│   ├── seed.js              puts data.js in the database
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── index.html           landing page (Figma design)
│   ├── stays.html           all stays + filters
│   ├── stay-details.html    one stay
│   ├── booking.html         booking request form
│   ├── booking-requests.html
│   ├── manage-stays.html    add, edit, delete
│   ├── css/                 base.css, landing.css, app.css
│   ├── js/                  api.js, ui.js, theme.js + one file for each page
│   └── assets/              fonts, icons, images
├── docs/screenshots/
└── README.md
```

## Database

| Collection | Required fields | Other fields |
|---|---|---|
| **stays** (main) | `name`, `location`, `category`, `pricePerNight`, `description` | `rating`, `imageUrl`, `amenities`, `featured` |
| **bookingrequests** (created by the visitor) | `guestName`, `email`, `stayId`, `checkIn`, `checkOut`, `guests` | `message`, `status`, `stayName` |
| **reviews** (landing page slider) | `guestName`, `photo`, `reviewsCount`, `rating`, `comment`, `monthsAgo`, `order` | |

`stayId` links a request to its stay. The server also copies the stay's name into the request, so old requests can still be read after a stay is deleted.

## API routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/stays` | All stays. Optional filters: `?category=Villa`, `?location=Cairo`, `?search=garden`, `?maxPrice=2000`, `?featured=true`. Order: `?sort=price-low`, `price-high` or `rating` |
| GET | `/api/stays/:id` | One stay |
| POST | `/api/stays` | Adds a stay |
| PUT | `/api/stays/:id` | Edits a stay |
| DELETE | `/api/stays/:id` | Deletes a stay |
| GET | `/api/booking-requests` | All booking requests, newest first |
| POST | `/api/booking-requests` | Creates a booking request |
| GET | `/api/reviews` | Reviews of the landing page |

| Status | When |
|---|---|
| 200 / 201 | Success / created |
| 400 | Missing or wrong data, an invalid id, or a body that is not JSON |
| 404 | No stay has this id, or the route does not exist |
| 500 | Unexpected server error |

Errors are JSON: `{ "error": "Please check the highlighted fields.", "fields": { "email": "Email must look like name@example.com." } }`

## The landing page and the Figma design

The landing page follows the light and dark frames of *Premium Stays Website Template*: 1280 × 4888 px, with the same positions, image sizes and colours. Texts and pictures were changed to fit StayFinder. Three things are different on purpose:

1. **Heading font.** The design uses a paid font (Roslindale). We use DM Serif Display, a free font with almost the same width.
2. **Logo size.** "StayFinder" is longer than the word "LOGO" in the design, so it is a little smaller to keep the menu in its place.
3. **Third row of services.** In the Figma file, this row of the dark version was dropped by mistake on top of the "About us" section of the light version. We put it back where it belongs.

The round theme button floats above the page and is not part of the design.

## Screenshots

| Page | Light | Dark |
|---|---|---|
| Landing | ![Landing, light](docs/screenshots/home-light.jpg) | ![Landing, dark](docs/screenshots/home-dark.jpg) |
| Stays | ![Stays, light](docs/screenshots/stays-light.jpg) | ![Stays, dark](docs/screenshots/stays-dark.jpg) |
| Stay details | ![Details, light](docs/screenshots/details-light.jpg) | ![Details, dark](docs/screenshots/details-dark.jpg) |
| Booking form | ![Booking, light](docs/screenshots/booking-light.jpg) | ![Booking, dark](docs/screenshots/booking-dark.jpg) |
| Booking requests | ![Requests, light](docs/screenshots/requests-light.jpg) | ![Requests, dark](docs/screenshots/requests-dark.jpg) |
| Manage stays | ![Manage, light](docs/screenshots/manage-light.jpg) | ![Manage, dark](docs/screenshots/manage-dark.jpg) |

## Credits

Photos are from [Unsplash](https://unsplash.com). Icons come from the Figma file, and the fonts are free fonts from Google Fonts. The stays and the reviews are invented for this project.
