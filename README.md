# Stock Screener - Oversold Stocks with Technical Analysis

A comprehensive stock screening application that identifies oversold stocks with healthy financials and provides visual technical analysis.

## Features

- **RSI-Based Screening**: Find stocks with RSI at or below 40 (customizable)
- **Financial Health Filtering**: Screen for companies with strong financials and growth
- **Customizable Price Range**: Filter stocks by price to match your investment budget
- **Visual Technical Analysis**: Interactive candlestick charts with volume indicators
- **Real-time Data**: Live stock data from Finnhub API
- **Technical Indicators**: RSI, SMA (20-day), SMA (50-day)
- **Comprehensive Market Coverage**: Screens US stock market (500+ stocks)

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **Charts**: Lightweight Charts (TradingView)
- **Data Source**: Finnhub API
- **Technical Indicators**: technicalindicators library

## Prerequisites

- Node.js 18+ and npm
- Finnhub API key (free tier available)

## Setup Instructions

### 1. Get Finnhub API Key

1. Visit [Finnhub.io](https://finnhub.io/)
2. Sign up for a free account
3. Copy your API key from the dashboard

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install workspace dependencies
npm run install-all
```

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and add your Finnhub API key:

```
PORT=3001
FINNHUB_API_KEY=your_actual_api_key_here
```

### 4. Run the Application

From the root directory:

```bash
# Run both frontend and backend concurrently
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Usage

### Screening for Stocks

1. **Set RSI Threshold**: Adjust the maximum RSI value (default: 40 for oversold stocks)
2. **Set Price Range**: Define minimum and maximum stock prices
3. **Configure Financial Filters**:
   - Minimum Market Cap (in millions)
   - Minimum Revenue Growth (%)
   - Minimum Profit Margin (%)
4. Click **"Scan Market"** to run the screener

### Viewing Technical Analysis

1. Click on any stock in the results table
2. View the interactive candlestick chart with:
   - Price action (candlesticks)
   - Volume (histogram)
   - RSI indicator
   - Simple Moving Averages (20-day and 50-day)

## Screening Criteria

### RSI (Relative Strength Index)
- **Below 30**: Strongly oversold
- **30-40**: Oversold
- **40-60**: Neutral
- Default threshold: 40

### Financial Health
The screener checks for:
- Positive revenue
- Revenue growth
- Profitability (positive profit margin)
- Reasonable P/E ratio (< 100)
- Manageable debt-to-equity ratio (< 2)

Stocks must pass at least 3 out of 5 health checks.

## API Endpoints

### POST `/api/screener/scan`
Screen stocks based on criteria

**Request Body:**
```json
{
  "maxRSI": 40,
  "minPrice": 10,
  "maxPrice": 100,
  "minMarketCap": 1000000000,
  "minRevenueGrowth": 5,
  "minProfitMargin": 0
}
```

### GET `/api/screener/chart/:symbol`
Get chart data for a specific stock

**Query Parameters:**
- `days`: Number of days of historical data (default: 90)

### GET `/api/screener/stock/:symbol`
Get detailed information for a specific stock

## Project Structure

```
stock-screener-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   └── types.ts       # TypeScript types
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   └── types/         # TypeScript types
│   └── package.json
└── package.json           # Root package.json
```

## Building for Production

```bash
# Build both frontend and backend
npm run build

# Start production server
cd server
npm start
```

## Rate Limiting

The free tier of Finnhub API has rate limits:
- 60 API calls/minute
- The screener processes stocks in batches with delays to stay within limits
- Results are cached for 5 minutes to improve performance

## Troubleshooting

### "FINNHUB_API_KEY not set" Warning
- Ensure you've created `server/.env` file
- Verify your API key is correctly copied
- Restart the server after adding the API key

### Slow Screening
- The screener processes 500+ stocks with rate limiting
- This can take several minutes to complete
- Consider adjusting filters to narrow down results faster

### No Results Found
- Try relaxing your filters (higher max RSI, wider price range)
- Check that your API key is valid
- Verify you have internet connectivity

## License

MIT

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.