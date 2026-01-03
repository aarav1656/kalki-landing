# Kalki - Prediction Markets Trading OS

A premium landing page for Kalki, a sophisticated trading infrastructure that connects to Polymarket, Limitless/Myriad, and Kalshi to analyze and execute strategies across prediction markets.

![Kalki Landing Page](./preview.png)

## Features

- **Dark Theme** with glass-morphism, emerald/cyan gradients, and radial glows
- **Fully Responsive** design optimized for desktop and mobile
- **Waitlist Form** with Supabase integration and full validation
- **Premium UI Components** with smooth animations and hover effects

## Sections

1. **Hero** - Product tagline with waitlist capture form
2. **How it Works** - Scan → Decide → Execute → Monitor flow
3. **Strategies** - Arbitrage, Momentum, Copy Trading, Market Making
4. **Integrations** - Polymarket, Limitless, Myriad, Kalshi, Dome API
5. **Risk & Monitoring** - Performance dashboard preview with risk features
6. **Footer CTA** - Final call to action with social links

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Database**: Supabase (for waitlist)

## Getting Started

### Prerequisites

- Node.js 18.18+ or 20.9+
- npm or yarn
- A Supabase project

### 1. Clone and Install

```bash
cd kalki-waitlist
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)

2. Go to the SQL Editor and run:

```sql
create table waitlist (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null unique,
  created_at timestamptz default now()
);

-- Optional: Enable Row Level Security
alter table waitlist enable row level security;

-- Allow anonymous inserts (for public waitlist)
create policy "Allow anonymous inserts" on waitlist
  for insert with check (true);
```

3. Get your project URL and anon key from Settings → API

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── waitlist/
│   │       └── route.ts      # Waitlist API endpoint
│   ├── globals.css           # Design system & styles
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Landing page
├── components/
│   ├── HeroSection.tsx       # Hero with waitlist form
│   ├── HowItWorksSection.tsx # 4-step process
│   ├── StrategiesSection.tsx # Strategy cards
│   ├── IntegrationsSection.tsx # Platform badges
│   ├── RiskMonitoringSection.tsx # Dashboard preview
│   └── FooterCTASection.tsx  # Footer & CTA
└── lib/
    └── supabase.ts           # Supabase client
```

## Customization

### Colors

Edit the CSS variables in `src/app/globals.css`:

```css
:root {
  --emerald-500: #10b981;
  --emerald-400: #34d399;
  --cyan-500: #06b6d4;
  --cyan-400: #22d3ee;
}
```

### Content

Update the copy in each component file under `src/components/`.

## Deployment

### Vercel (Recommended)

```bash
npm run build
vercel
```

Set the environment variables in Vercel's project settings.

### Other Platforms

Build the production bundle:

```bash
npm run build
npm start
```

## License

MIT
