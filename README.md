# chat-ts

A NestJS backend for chat and retrieval-augmented generation (RAG), built with LangChain.js, Chroma, and OpenAI.

## Overview

This project provides a backend API for:
- `POST /chat` — conversational chat powered by an OpenAI-based agent
- `POST /upload` — upload `.pdf` or `.txt` files for document ingestion and retrieval
- document search via an in-memory RAG vector store

The app is implemented in TypeScript with NestJS and serves static assets from `public/`.

## Features

- Agent-based chat using `gpt-4o-mini`
- Upload and ingest PDF/TXT files
- In-memory document embedding and similarity search
- Session-aware chat via `sessionId`
- CORS enabled for frontend integration

## Prerequisites

- Node.js 20+ (recommended)
- npm
- OpenAI API key

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
```

3. Run the development server:

```bash
npm run start:dev
```

The server listens on `http://localhost:3000` by default.

## Available Scripts

- `npm run start:dev` — start NestJS in watch mode
- `npm run start` — start NestJS normally
- `npm run build` — compile TypeScript to `dist/`
- `npm run lint` — lint TypeScript files
- `npm run format` — format source files with Prettier
- `npm run test` — run Jest tests
- `npm run test:e2e` — run end-to-end tests

## API Endpoints

### POST /chat

Accepts a chat request payload and returns the agent response.

Request body example:

```json
{
  "sessionId": "example-session",
  "messages": [
    {
      "role": "user",
      "content": "Hello, how are you?"
    }
  ]
}
```

Response example:

```json
{
  "answer": "Hi there! I'm here to help."
}
```

> Note: The backend currently reads `sessionId` from the request body to keep chat context separate per session.

### POST /upload

Upload a `.pdf` or `.txt` file using multipart/form-data with field name `file`.

Example using `curl`:

```bash
curl -X POST http://localhost:3000/upload \
  -F "file=@./document.pdf"
```

Successful response:

```json
{
  "message": "File uploaded and indexed successfully",
  "filename": "document.pdf"
}
```

## Notes

- Uploaded files are temporarily saved to `./uploads/` and deleted after ingestion.
- The current RAG implementation stores embeddings in memory, so data resets when the server restarts.
- The app serves static files from `public/` at the root path.

## Project Structure

- `src/main.ts` — application bootstrap and CORS configuration
- `src/app.module.ts` — root module and feature module imports
- `src/chat/` — chat controller, service, and DTO definitions
- `src/upload/` — upload controller and service
- `src/rag/` — document ingestion and vector search logic

## Environment Variables

- `OPENAI_API_KEY` — required for OpenAI access
- `PORT` — optional (defaults to `3000`)

## Troubleshooting

- If chat requests fail, verify `OPENAI_API_KEY` is set and valid.
- If uploads fail, ensure the file is `.pdf` or `.txt`.
- Check console logs for NestJS startup errors.

