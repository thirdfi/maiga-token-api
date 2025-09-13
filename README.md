# Token API

A simple Fastify-based API for MAIGA token related operations on BSC (Binance Smart Chain).

## Features

- Get total supply of MAIGA token
- Get circulating supply of MAIGA token

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `env-example`:
```bash
cp env-example .env
```

3. Configure your environment variables in `.env`:
   - `PORT`: Server port
   - `BSC_RPC_URL`: BSC RPC endpoint URL

## Development

Start the development server:
```bash
npm run dev
```

Build the project:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## API Endpoints

- `GET /total-supply` - Returns the total supply of MAIGA token (1,000,000,000)
- `GET /circulating-supply` - Returns the circulating supply of MAIGA token

## License

MIT
