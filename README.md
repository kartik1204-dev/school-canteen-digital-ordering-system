# School Canteen Digital Ordering System

A production-quality frontend prototype for Edzy's frontend screening assignment. The application is built with React, TypeScript, Tailwind CSS, Zustand, React Query, Axios, React Hook Form, and React Router DOM.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- React Query
- Axios
- Zustand
- React Hook Form + Zod
- React Router DOM
- Sonner for notifications

## Features

- Snacks page with card-based layout
- Order modal with student selection and quantity control
- Students listing with referral code and total spend
- Student detail view with order history table
- Create student flow with validation and auto-generated referral code preview
- Async mock API layer with realistic delay and error simulation
- Loading, empty, and error states
- Recent orders persisted in localStorage
- Fully responsive startup-style UI

## Folder Structure

```bash
src/
├── api/
├── components/
│   ├── common/
│   ├── layout/
│   ├── orders/
│   ├── snacks/
│   └── students/
├── data/
├── hooks/
├── pages/
├── store/
├── types/
└── utils/
```

## Setup Instructions

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Mock Data Approach

The app uses a local `mockData.json` file as the source of truth. A mock service layer inside `src/api/canteenApi.ts` simulates backend behavior with async latency, read/write operations, and lightweight random error simulation for testing resilient UI states.

## Architecture Notes

- React Query handles server-state caching and invalidation.
- Zustand manages UI state for the global order modal.
- Reusable components keep the app scalable and interview-friendly.
- Utility functions centralize formatting, referral code generation, and localStorage persistence.

## Submission Notes

Include the following when submitting:

- GitHub repository link
- README.md
- PROMPTS_USED.md
- Short email with setup notes