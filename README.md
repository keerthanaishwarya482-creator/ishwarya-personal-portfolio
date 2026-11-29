# Ishwarya V — Portfolio

A React + TypeScript portfolio website.

## Setup

1. Install Node.js (LTS).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and add the Supabase project URL and public anon/publishable key used by this portfolio.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Available checks

- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript check

The contact form uses the Supabase `contact_messages` table. The SQL migrations in `supabase/migrations` create the table and set its public insert permissions. Apply those migrations to the connected Supabase project before expecting contact-form submissions to work.

## Project previews

The five project-card preview images are stored in `public/images`. They are illustrative portfolio preview artwork supplied for the project cards, not verified live-application screenshots.

## Environment safety

Do not commit `.env`. Configure local environment values using `.env.example` as a template.
