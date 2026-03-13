# MedFolio — CV & CME Platform for Healthcare Professionals

A full-stack SaaS application built with Next.js 14, Supabase, and TypeScript. Helps healthcare professionals build CVs, track CME credits, manage professional licenses, and store certificates.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database & Auth**: Supabase (PostgreSQL + Auth + Storage)
- **Styling**: Tailwind CSS with custom design system
- **Forms**: React Hook Form + Zod validation
- **AI**: OpenAI GPT-4o-mini (optional — for CV suggestions)
- **Language**: TypeScript

## Features

| Feature | Description |
|---------|-------------|
| 🏥 CV Builder | Multi-step form with live preview and PDF export |
| 📚 CME Tracker | Log activities, track credits by year & category |
| 🛡️ License Manager | Track expiry dates with automated status badges |
| 🏆 Certificates | Store and organize professional certificates |
| 🤖 AI Suggestions | GPT-powered summary and description improvements |
| 📄 PDF Export | Print-ready CV export via browser print |

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run `supabase/schema.sql`
3. Create storage buckets: `certificates` and `avatars` (both public)

### 3. Configure environment
```bash
cp .env.example .env.local
# Fill in your Supabase URL and anon key
```

### 4. Run the app
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── (auth)/         # Login & signup pages
├── (dashboard)/    # Protected app pages
│   ├── dashboard/
│   ├── cv-builder/
│   ├── cme-tracker/
│   ├── license-tracker/
│   ├── certificates/
│   ├── my-resumes/
│   └── settings/
└── api/            # REST API routes
components/
├── cv-builder/     # CV form sections
├── cme-tracker/    # CME table & forms
├── landing/        # Marketing page
├── layout/         # Sidebar, navbar
└── ui/             # Design system
lib/
├── supabase/       # Auth helpers
├── utils/          # Constants & helpers
└── validations/    # Zod schemas
supabase/
└── schema.sql      # Database schema
```

## Deployment

Deploy to Vercel with one click:

```bash
npx vercel
```

Set environment variables in your Vercel project dashboard.

## License

MIT
