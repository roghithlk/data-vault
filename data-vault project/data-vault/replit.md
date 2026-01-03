# Vault-Guard

A secure password/secrets management application with end-to-end encryption.

## Overview

Vault-Guard is a full-stack web application that allows users to securely store and manage their secrets (passwords, API keys, notes, etc.) with client-side encryption using AES-256.

## Tech Stack

- **Frontend**: React 18 with TypeScript, Vite, TailwindCSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Replit Auth (OpenID Connect)
- **Encryption**: CryptoJS (AES-256 client-side encryption)

## Project Structure

```
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components including shadcn/ui
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and helpers
│   │   └── pages/       # Page components
│   └── index.html
├── server/              # Express backend
│   ├── replit_integrations/  # Replit Auth integration
│   ├── routes.ts        # API routes
│   └── index.ts         # Server entry point
├── shared/              # Shared types and schemas
│   ├── models/          # Data models
│   └── schema.ts        # Drizzle database schema
└── package.json
```

## Development

- **Dev Server**: `npm run dev` - Starts the development server on port 5000
- **Build**: `npm run build` - Builds for production
- **Start**: `npm start` - Runs production build
- **Database**: `npm run db:push` - Pushes schema changes to database

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (auto-configured by Replit)
- `REPLIT_DOMAINS` - Used for Replit Auth callback URLs
- `REPL_ID` - Replit environment identifier

## Key Features

1. **End-to-End Encryption**: Secrets are encrypted on the client before being sent to the server
2. **Replit Authentication**: Secure user authentication via Replit's OpenID Connect
3. **Secret Management**: Create, view, and manage encrypted secrets
4. **Responsive UI**: Modern, mobile-friendly interface with shadcn/ui components
