# Astute FMA

A straightforward, friendly website for **Astute FMA**, a UK-focused financial advice business.

The idea is simple: make it easier for individuals and families to understand how Astute FMA can help them plan for the future. The site introduces the business, explains its services, shares client stories, and gives visitors a clear way to get in touch — without burying everything in financial jargon.

## What’s on the site?

- **About Astute FMA** – an introduction to the team’s approach to practical, personal financial advice.
- **Services** – an overview of pension planning, inheritance tax planning, life insurance, travel insurance, family wealth guidance, and investment management.
- **Client stories** – examples of the kinds of financial goals and planning conversations the business supports.
- **Contact** – a simple way for visitors to start a conversation.

## The tech behind it

The site is built with:

- [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/) for the interface
- [Vite](https://vite.dev/) for local development and builds
- [Hono](https://hono.dev/) running on [Cloudflare Workers](https://developers.cloudflare.com/workers/) for the app's edge runtime and deployment

## Running it locally

You'll need a recent version of Node.js and npm.

Install the dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite will print the local URL in your terminal (usually [http://localhost:5173](http://localhost:5173)).

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Builds the app for production |
| `npm run preview` | Builds the app and previews the production output locally |
| `npm run lint` | Runs ESLint |
| `npm run check` | Runs the TypeScript/build checks and a Cloudflare deploy dry run |
| `npm run deploy` | Deploys the app to Cloudflare Workers |
| `npx wrangler tail` | Streams logs from the deployed Worker |

## A note

This repository contains the website implementation. The financial information and service descriptions on the site are there to introduce Astute FMA and its offering; visitors should speak with the business directly about their own circumstances.
