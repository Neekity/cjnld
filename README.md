# 春节高速路况实时监控

Spring Festival Highway Traffic Real-time Monitor — a dashboard that visualizes live traffic conditions on major Chinese national highways using Gaode Maps.

## Features

- Real-time traffic layer overlay on Gaode (AMap) dark-themed map
- Live traffic status for 8 major national highways (G1–G6, G15, G25)
- Auto-refresh with configurable interval (default 2 minutes)
- Relative timestamp display ("just now", "2 minutes ago")
- Traffic statistics dashboard (congestion %, average speed)
- Highway filter with select/deselect all
- Color-coded traffic legend (smooth / slow / congested / blocked)
- Responsive layout for desktop, tablet, and mobile
- Error boundary with graceful fallback UI
- Retry with exponential backoff for API resilience

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| State | Zustand 5 |
| HTTP | Axios |
| Map | Gaode Maps (AMap) JS API 2.0 |
| Lint | ESLint 9 |

## Prerequisites

- Node.js >= 18
- npm >= 9
- A Gaode Maps API key (free tier available)

## Getting a Gaode API Key

1. Visit [Gaode Developer Console](https://console.amap.com/)
2. Register or log in with your account
3. Navigate to "应用管理" (Application Management) > "我的应用" (My Apps)
4. Click "创建新应用" (Create New App), fill in the name and select "交通" (Traffic) category
5. Inside the app, click "添加Key" (Add Key):
   - Service platform: "Web端(JS API)" (Web - JS API)
   - Fill in the allowed domains (use `*` for development)
6. Copy the generated **Key** and **安全密钥** (Security Code)

## Setup

```bash
# Clone the repository
git clone <repo-url>
cd cjnld

# Install dependencies
npm install

# Configure environment variables
cp .env.local.example .env.local
# Edit .env.local and fill in your Gaode API key and security code
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_AMAP_KEY` | Yes | — | Gaode Maps JS API key |
| `VITE_AMAP_SECURITY_CODE` | Yes | — | Gaode Maps security code |
| `VITE_API_BASE_URL` | No | `https://restapi.amap.com/v3` | Gaode REST API base URL |
| `VITE_TRAFFIC_REFRESH_INTERVAL` | No | `120000` | Traffic data refresh interval (ms) |
| `VITE_MAP_REFRESH_INTERVAL` | No | `60000` | Map traffic layer refresh interval (ms) |

## Development

```bash
# Start dev server
npm run dev

# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── common/          # ErrorBoundary, Loading
│   ├── map/             # MapContainer (Gaode map + traffic layer)
│   └── traffic/         # TrafficStats, HighwayFilter, TrafficLegend
├── config/
│   └── env.ts           # Environment variable parsing
├── hooks/
│   ├── useAutoRefresh.ts  # Configurable auto-refresh with relative timestamps
│   ├── useMapInit.ts      # AMap SDK loading and map initialization
│   └── useTrafficData.ts  # Traffic data fetching with error handling
├── services/
│   ├── api/
│   │   └── gaodeApi.ts    # Gaode REST API client with retry logic
│   └── mapService.ts      # AMap SDK loader and map factory
├── stores/
│   ├── mapStore.ts        # Map instance state (Zustand)
│   └── trafficStore.ts    # Traffic data and filter state (Zustand)
├── types/
│   ├── map.types.ts       # Map-related TypeScript interfaces
│   ├── traffic.types.ts   # Traffic-related TypeScript interfaces
│   └── global.d.ts        # Global type declarations
├── utils/
│   └── constants.ts       # Highway definitions, colors, API config
├── App.tsx                # Root layout with header, map, sidebar
├── App.css                # All application styles
└── main.tsx               # Entry point
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings:
   - `VITE_AMAP_KEY`
   - `VITE_AMAP_SECURITY_CODE`
4. Deploy — Vite is auto-detected

### Manual

```bash
npm run build
# Serve the dist/ directory with any static file server
npx serve dist
```

## Troubleshooting

**Map doesn't load / blank screen**
- Verify `VITE_AMAP_KEY` and `VITE_AMAP_SECURITY_CODE` are set in `.env.local`
- Check browser console for AMap SDK errors
- Ensure your API key has "Web端(JS API)" service enabled
- Verify your domain is in the key's allowed list

**Traffic data shows all "smooth"**
- The Gaode traffic API may return limited data for some highways
- Check the browser Network tab for API response details
- Verify the API key has traffic query permissions

**Build fails with type errors**
- Run `npx tsc --noEmit` to see detailed type errors
- Ensure all dependencies are installed: `npm install`

**Auto-refresh not working**
- Check if auto-refresh is paused (look for "Paused" button in header)
- Verify network connectivity
- Check browser console for errors

## License

MIT
