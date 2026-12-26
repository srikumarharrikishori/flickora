# Flickora

Flickora is a responsive movie watchlist application that helps users discover movies, manage their personal watchlist, add ratings and keep track of their watching progress.

This project was developed for the Advanced Client-Side Development coursework (5COSC026W).

## Live Website

[Open Flickora on GitHub Pages](https://srikumarharrikishori.github.io/flickora/)

## Technologies Used

- React
- TypeScript
- Vite
- CSS
- React Router
- Zustand
- Lucide React
- Vitest
- React Testing Library
- Git and GitHub Pages

## Features

- Discover featured movies
- Search, filter and sort movies
- View movie information
- Add, edit and delete movies
- Manage a personal watchlist
- Mark movies as watched or unwatched
- Add personal ratings and notes
- View dashboard statistics
- Simulated login and logout
- Protected routes
- Form validation
- Responsive layouts
- Loading, error and empty states

## Installation

Make sure Node.js and npm are installed. The project uses Node.js 24.

Clone the repository:

```bash
git clone https://github.com/srikumarharrikishori/flickora.git
cd flickora
```

Install the dependencies:

```bash
npm ci
```

Start the application:

```bash
npm run dev
```

Open the local URL shown in the terminal. An internet connection is needed to load the external movie artwork and Google Fonts.

## Demo Account

| Field | Value |
| --- | --- |
| Email | demo@example.com |
| Password | Demo123! |

These are fictional credentials for the simulated login feature. Do not use real account details.

## Project Structure

```text
flickora/
├── public/
│   └── data/
│       └── movies.json
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── styles/
│   ├── tests/
│   ├── types/
│   └── utils/
├── docs/
│   └── screenshots/
├── package.json
├── vite.config.ts
└── README.md
```

- **components/** - Reusable UI components
- **hooks/** - Reusable application logic
- **pages/** - Application pages
- **services/** - Movie data operations
- **store/** - Global state management
- **styles/** - Website styling and responsive layouts
- **tests/** - Automated tests
- **types/** - TypeScript types
- **utils/** - Filtering, validation and statistics
- **public/data/** - Initial movie JSON data

## Movie Data

The initial movie collection is stored in `public/data/movies.json`, which contains 24 movie records.

Each record includes information such as the movie ID, title, description, director, release year, genre, duration, catalogue rating, poster URL, watch status, watchlist membership, personal rating and notes. Some movies also include backdrop or alternate poster URLs.

The application retrieves the initial data using `fetch()`. The movie service handles data operations, while Zustand manages the global movie state. Changes to the collection are saved in `localStorage`, allowing them to remain available after refreshing the page on the same browser.

There is no real database or backend. Changes are stored locally and are not shared between different devices or users. Catalogue ratings are illustrative demo ratings rather than live review scores.

## Authentication

Flickora uses simulated authentication without a real backend. A demonstration session token is stored in `sessionStorage`.

Protected routes check the token before allowing users to access restricted pages. Logging out removes the token from the session.

This approach demonstrates the login process but does not provide real security. JavaScript can access `sessionStorage`, so a cross-site scripting (XSS) vulnerability could expose the token. Client-side route protection also cannot enforce server-side authorisation.

A production application would require backend authentication, server-side access checks and an appropriate secure session management approach.

## Testing

Vitest and React Testing Library are used to test movie filtering, form validation, dashboard statistics, movie cards and protected routes.

Run the automated tests:

```bash
npm test
```

Run lint checks:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Screenshots

### Discover Page

![Discover page](docs/screenshots/discover1.png)

### Movies Page

![Movies page](docs/screenshots/movies.png)

### Movie Details Page

![Movie details page](docs/screenshots/details.png)

### Watchlist

![Watchlist page](docs/screenshots/watchlist.png)

### Dashboard

![Dashboard page](docs/screenshots/dashboard.png)

### Login

![Login page](docs/screenshots/login.png)

### Add Movie

![Add movie page](docs/screenshots/add-movie.png)


## Deployment

The project is configured for deployment using GitHub Pages and GitHub Actions. Vite generates the static production build, and HashRouter supports client-side navigation on GitHub Pages.

## Asset Credits

Movie artwork is loaded from external URLs listed in `public/data/movies.json`. Sources include TMDB's image CDN, IMDb, Moviebuff, Universal Studios' official Odyssey artwork, the Sinners official toolkit, Kotaku, FlickDirect, Art of the Movies, ScreenCrush and a third-party film artwork collection hosted on GitHub.

Manrope and Bodoni Moda are loaded through Google Fonts. Runiga is the preferred locally installed display font, with Bodoni Moda available as a fallback. Runiga font files are not included in the repository.

All film artwork and fonts remain the property of their respective rights holders. Source attribution does not establish permission to republish or redistribute an asset. Artwork is linked rather than bundled, and any required permissions or licensing terms must be checked before publishing.

## AI Usage Declaration

ChatGPT was used throughout the project for planning, generating and revising application code, developing the user interface, writing tests, troubleshooting errors, explaining implementation choices, preparing documentation and providing deployment guidance.

An AI-assisted design reference was also used to guide the final appearance. AI assistance influenced the majority of the submitted implementation, including the React components, TypeScript utilities, Zustand stores, styling and tests. The development process involved applying and reviewing the suggested changes in the local project.

## Reflection

For this coursework, I chose the Movie Watchlist domain and developed Flickora, a client-side application for discovering movies and managing a personal collection. I wanted the website to have a cinematic appearance while keeping the navigation and controls straightforward. The main features include browsing, searching, filtering, CRUD operations, watchlists, ratings and a dashboard for viewing progress.

The project was developed in stages, with Git commits used to record individual changes. One challenge occurred when running the automated tests. Vitest was not recognised, and TypeScript reported missing testing-related modules. The issue was related to the testing dependencies, which needed to be installed before the tests and build could run. This highlighted the importance of checking project dependencies and running verification commands after changes.

Another challenge was matching the original design reference. Rather than replacing the existing project, I kept its structure and made changes to the navigation, featured movie section, styling and responsive layouts. The application uses CSS media queries to adapt the interface for different screen sizes.

The project brought together the use of typed React components, controlled forms and shared application state. The initial movie data is retrieved from a JSON file, Zustand manages shared state, and localStorage provides browser-based persistence. The authentication feature uses sessionStorage for a demonstration token, but this does not provide real server-side authorisation and remains vulnerable if malicious JavaScript can run in the application.

ChatGPT provided substantial assistance with the code, design, debugging, testing and documentation. With more time, I would improve the artwork reliability, extend the automated tests and implement a real backend with secure authentication and persistent user accounts.
