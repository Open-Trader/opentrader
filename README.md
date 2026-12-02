<p align="center">
  <a href="https://github.com/bludnic/opentrader" title="OpenTrader">
    <img src=".github/images/logo-dark-rounded.png" alt="OpenTrader logo" width="128" />
  </a>
</p>

[![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/bludnic/opentrader/dev.yml)](https://github.com/bludnic/opentrader/actions)
[![NPM Version](https://img.shields.io/npm/v/opentrader?color=blue)](https://www.npmjs.com/package/opentrader)
[![GitHub commit activity](https://img.shields.io/github/commit-activity/m/bludnic/opentrader)](https://github.com/bludnic/opentrader/graphs/contributors)
[![Static Badge](https://img.shields.io/badge/Twitter-black?logo=X&color=white&logoColor=black)](https://x.com/intent/follow?screen_name=OpenTraderLabs)
[![Static Badge](https://img.shields.io/badge/Discord-white?logo=Discord)](https://discord.gg/RS7y3ffvvG)
[![Static Badge](https://img.shields.io/badge/Reddit-white?logo=Reddit)](https://www.reddit.com/r/OpenTrader)
[![Static Badge](https://img.shields.io/badge/Telegram-white?logo=Telegram)](https://t.me/+cJLNxLSjcW83Njgy)

[OpenTrader](https://github.com/bludnic/opentrader) is a self-hosted cryptocurrency trading bot, featuring built-in and highly customizable strategies, integration with technical indicators, high-frequency trading, and cross-exchange trading with support for 100+ exchanges via CCXT.

**Features:**

- **✨ Robust UI**: A user-friendly interface for managing the bots.
- **🌐 Multiple Exchanges:** Trade across various cryptocurrency exchanges.
- **📝 Paper Trading**: Test your strategies without risking real money.
- **📊 Backtesting:** Backtest your strategies using historical data.
- **⚙️ Easy Installation:** Install effortlessly via NPM.

**Strategies:**

- ☑️ [GRID](packages/bot-templates/src/templates/grid-bot.ts): Make profits from market fluctuations by creating a grid of buy and sell orders.
- ☑️ [DCA](packages/bot-templates/src/templates/dca.ts): Entry with multiple orders to average the entry price and sell on price swings.
- ☑️ [RSI](packages/bot-templates/src/templates/rsi.ts): Places orders based on the RSI indicator value.
- 🛠️ [CUSTOM](https://github.com/Open-Trader/custom-strategy): Build your own strategy in just a few lines of code.

# 💓 Status of the Project

This project is a personal passion, developed in my free time. If you find it useful, please give it a ⭐️. Your support means a lot and motivates me to keep improving the bot. If you'd like to make a [donation](#Donate), see the options below. 💖

# 🍩 Donate

If you find OpenTrader useful and would like to support its development, consider making a donation. Your contributions will help cover the costs of maintaining and improving this project.

**Donate via:**

- **Bitcoin (BTC):** `1LBqWWne1ac455UmUDVF32ozVAhy1HgVXn`
- **Ethereum (ETH):** `0x60371d49F9Cc7ec7d7e34979D5DD31996B7B43Ff`

Thank you for your support!

# 👋🏻 Join our Community

👥 Connect with developers, request features, and receive support. Join our community on [Discord](https://discord.gg/RS7y3ffvvG).

[![Static Badge](https://img.shields.io/badge/Discord-white?logo=Discord&style=for-the-badge&color=white&logoColor=7289da)](https://discord.gg/RS7y3ffvvG)
[![Static Badge](https://img.shields.io/badge/Telegram-white?logo=Telegram&style=for-the-badge&color=white)](https://t.me/+cJLNxLSjcW83Njgy)
[![Static Badge](https://img.shields.io/badge/Reddit-white?logo=Reddit&style=for-the-badge&color=white)](https://www.reddit.com/r/OpenTrader)

🔔 For announcements and updates, follow us on [Twitter](https://twitter.com/intent/follow?screen_name=OpenTraderLabs) and [Telegram](https://t.me/opentrader_pro).

[![Static Badge](https://img.shields.io/badge/Twitter-white?logo=X&style=for-the-badge&color=black)](https://twitter.com/intent/follow?screen_name=OpenTraderLabs)
[![Static Badge](https://img.shields.io/badge/Telegram-white?logo=Telegram&style=for-the-badge&color=24A1DE&logoColor=white)](https://t.me/opentrader_pro)

# ⚡️ Quick start

Get started with OpenTrader in just a few steps. Follow this quick guide to install, configure, and run your crypto trading bot.

> [!NOTE]
> OpenTrader requires Node.js v22 or higher. You can check your Node.js version by running `node -v`

## Installation

1. Install OpenTrader globally using npm:

```bash
npm install -g opentrader
```

2. Set an admin password for later accessing the OpenTrader UI:

```bash
opentrader set-password <password>
```

3. Start the OpenTrader app

```bash
opentrader up
```

The app will start the RPC server and listen on port 8000.

> **Tip**: Use `opentrader up -d` to start the app as a daemon. To stop it, run `opentrader down`.

# Usage

## UI

The user interface allows managing multiple bots and strategies, viewing backtest results, and monitoring live trading.

![UI Preview](.github/images/ui.png)

You can access the OpenTrader UI on: http://localhost:8000

## CLI

### Connect an exchange

Copy the `exchanges.sample.json5` file to `exchanges.json5` and add your API keys.

> Available exchanges: OKX, BYBIT, BINANCE, KRAKEN, COINBASE, GATEIO, BITGET

### Choose a strategy

Create the strategy configuration file `config.json5`. We will use the `grid` strategy as an example.

```json5
{
  // Grid strategy params
  settings: {
    highPrice: 70000, // upper price of the grid
    lowPrice: 60000, // lower price of the grid
    gridLevels: 20, // number of grid levels
    quantityPerGrid: 0.0001, // quantity in base currency per each grid
  },
  pair: "BTC/USDT",
  exchange: "DEFAULT",
}
```

> Currently supported strategies: `grid`, `dca`, `rsi`

### Run a backtest

Command: `opentrader backtest <strategy> --from <date> --to <date> -t <timeframe>`

Example running a `grid` strategy on `1h` timeframe.

```bash
opentrader backtest grid --from 2024-03-01 --to 2024-06-01 -t 1h
```

> To get more accurate results, use a smaller timeframe, e.g. 1m, however, it will take more time to download OHLC data from the exchange.

### Running a Live Trading

Command: `opentrader trade <strategy>`

Example running a live trading with `grid` strategy.

```bash
opentrader trade grid
```

> To stop the live trading, run `opentrader stop`


# Deployment

## Run with PM2

PM2 can supervise the built standalone server and restart it if the process exits. This runs the standalone server directly; do not combine PM2 with `opentrader up -d`, which starts a separate detached daemon process.

1. Install the project dependencies and prepare the database:

```bash
pnpm install
cp .env.example .env
```

Set a strong `ADMIN_PASSWORD` in `.env` before exposing the server. Then run:

```bash
pnpm exec moon run prisma:migrate
pnpm exec moon run prisma:seed
pnpm exec moon run :build
npm install --global pm2
```

2. Start the server with the repository's PM2 process configuration:

```bash
pm2 start ecosystem.config.cjs
pm2 status
pm2 logs opentrader
```

The configuration runs `app/dist/standalone.mjs` from the `app` directory and loads environment variables from the root `.env` file. The standalone server defaults to `localhost:4000`; set `HOST=0.0.0.0` and `PORT=4000` in `.env` only when access from other machines is required.

Stop or remove the process with:

```bash
pm2 stop opentrader
pm2 delete opentrader
```

## Run with Docker Compose

Docker Desktop or a Docker Engine with the Compose plugin is required. The public `dev` service builds the root `Dockerfile`:

```bash
cp .env.example .env
```

Change `ADMIN_PASSWORD` in `.env` to a strong value, then start the service:

```bash
docker compose up --build -d dev
docker compose logs -f dev
```

Open [http://localhost:5000](http://localhost:5000). The service stores its SQLite database under `./opentrader_data`, which is mounted from the host so data remains available when the container is recreated.

Stop the service with:

```bash
docker compose down
```

The `monolith` service uses `pro.Dockerfile` and requires access to the private `opentrader-pro` repository; it is not required for the public `dev` service.

## Run in GitHub Codespaces

Create a Codespace from the repository's `dev` branch using **Code → Codespaces → Create codespace**. The checked-in devcontainer configuration includes Docker-in-Docker and pnpm features.

Verify the toolchain before installing dependencies:

```bash
node -v
pnpm -v
```

Use Node.js 22.12 or newer and pnpm 10 or newer. From the repository root:

```bash
pnpm install
cp .env.example .env
```

Set a strong `ADMIN_PASSWORD` in `.env`, then load the environment into the current shell before running the database tasks:

```bash
set -a
. ./.env
set +a

pnpm exec moon run prisma:migrate
pnpm exec moon run prisma:seed
pnpm exec moon run :build
```

Start the daemon on an interface reachable through Codespaces port forwarding:

```bash
./bin/cli.sh up --host 0.0.0.0 --port 8000 --detach
```

Open port `8000` from the Codespaces **Ports** panel and keep its visibility private unless public access is intentional. Stop the daemon with:

```bash
./bin/cli.sh down
```

The optional `opentrader-pro` submodule is private and is not needed for the public CLI workflow.

# Project structure

- Strategies dir: [packages/bot-templates](/packages/bot-templates/src/templates)
- Indicators: [packages/indicators](/packages/indicators/src/indicators)
- Exchange connectors: [packages/exchanges](/packages/exchanges/src/exchanges)

# 🪪 License

Licensed under the [Apache 2.0](http://www.apache.org/licenses/LICENSE-2.0) License. See the [LICENSE](LICENSE) file for more information.

# Disclaimer

This software is for educational purposes only. USE THE SOFTWARE AT YOUR OWN RISK. THE AUTHORS AND ALL AFFILIATES ASSUME NO RESPONSIBILITY FOR YOUR TRADING RESULTS. Do not risk money that you are afraid to lose. There might be bugs in the code - this software DOES NOT come with ANY warranty.
