# Tanzania Tourism

A responsive Tanzania travel website built with Next.js. It showcases safari destinations, tour packages, Kilimanjaro climbs, Zanzibar holidays, day trips, and a trip-request form.

## Features

- Destination and safari overview pages
- Dynamic destination and tour detail routes
- Kilimanjaro, Zanzibar, and day-trip landing pages
- Trip booking-request form
- Static sample content managed in TypeScript
- Responsive navigation and Tailwind CSS styling
- Privacy and terms pages

## Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

## Getting Started

### Prerequisites

- Node.js 20.9.0 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```


## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── app/
│   ├── about/
│   ├── booking/
│   ├── day-trips/
│   ├── destinations/
│   │   └── [slug]/
│   ├── kilimanjaro/
│   ├── privacy/
│   ├── safaris/
│   │   └── [slug]/
│   ├── terms/
│   ├── zanzibar/
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   └── Header.tsx
└── lib/
    └── data.ts
```

## Content and Customization

Sample destinations and tour packages are stored in `src/lib/data.ts`.

- Update `destinations` to change destination cards and detail pages.
- Update `tours` to change safari packages and itineraries.
- Update image URLs in `src/lib/data.ts` and the page components.
- Replace placeholder contact details in `src/components/Footer.tsx`.
- Update site metadata in `src/app/layout.tsx`.

The footer also contains placeholder email, telephone, and address values that should be replaced before publishing.

## Booking Form Status

The booking page is currently a frontend UI. Its submit control does not send or persist data; a booking API, form service, email integration, or database must be added before it is used in production.

## External Images

The site currently loads sample images from Unsplash. The application requires internet access to display these images. Download and serve local optimized assets if the website must work without external image-hosting dependencies.

## Deployment

This project can be deployed on any platform that supports Next.js, such as Vercel, Netlify, or a Node.js hosting environment.

Example production commands:

```bash
npm run build
npm start
```