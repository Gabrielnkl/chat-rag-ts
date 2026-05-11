# NestJS ChatApp Backend — Study Plan

> Goal: Rebuild the Python/FastAPI backend in NestJS to learn TypeScript backend development.
> The existing Next.js frontend stays untouched — you're only replacing the backend.

---

## What You're Building

| Feature | Original (Python) | Your Goal (NestJS) |
|---|---|---|
| Chat endpoint | FastAPI `/chat` | NestJS `POST /chat` |
| File upload | FastAPI `/upload` | NestJS `POST /upload` |
| RAG retrieval | LangChain + Chroma | LangChain.js + Chroma |
| Conversation memory | LangChain memory | LangChain.js memory |
| AI model | OpenAI via LangChain | OpenAI via LangChain.js |

---

## Phase 1 — NestJS Project Setup

**Goal:** Get a running NestJS project that you understand from scratch.

### Steps

- [ ] Install the NestJS CLI globally
  ```bash
  npm install -g @nestjs/cli
  ```
- [ ] Scaffold a new project
  ```bash
  nest new chatapp-backend
  cd chatapp-backend
  ```
- [ ] Explore the generated structure:
  - `src/app.module.ts` → root module (like FastAPI's app instance)
  - `src/main.ts` → entry point (like `uvicorn` startup)
  - `src/app.controller.ts` → handles HTTP routes
  - `src/app.service.ts` → business logic layer
- [ ] Start the dev server and confirm it runs
  ```bash
  npm run start:dev
  ```

### Concepts to Study
- What is a **Module** in NestJS?
- What is **Dependency Injection** and why does NestJS use it?
- Controller vs Service separation

---

## Phase 2 — Chat Endpoint

**Goal:** Create a `POST /chat` endpoint that talks to OpenAI.

### Steps

- [ ] Install dependencies
  ```bash
  npm install @nestjs/config dotenv @langchain/openai langchain
  ```
- [ ] Set up `ConfigModule` in `app.module.ts` to load `.env`
- [ ] Create a `chat` module, controller, and service
  ```bash
  nest generate module chat
  nest generate controller chat
  nest generate service chat
  ```
- [ ] In `chat.service.ts`, initialize an OpenAI LLM via LangChain.js
- [ ] In `chat.controller.ts`, create the `POST /chat` route
  - Accept `{ message: string, session_id: string }` in the body
  - Return `{ answer: string }`
- [ ] Use a DTO (Data Transfer Object) with class-validator to validate the request body
  ```bash
  npm install class-validator class-transformer
  ```
- [ ] Test with curl or Postman

### Concepts to Study
- NestJS **decorators**: `@Controller`, `@Post`, `@Body`, `@Injectable`
- **DTOs** and why they matter for typed inputs
- `@nestjs/config` and environment variables

---

## Phase 3 — Conversation Memory

**Goal:** Give the chatbot session-based memory so it remembers previous messages.

### Steps

- [ ] Study LangChain.js `BufferMemory` and `ConversationChain`
- [ ] In `chat.service.ts`, create a `Map<string, BufferMemory>` keyed by `session_id`
- [ ] For each chat request:
  - Look up (or create) the memory for that session
  - Pass it into the `ConversationChain`
  - Return the answer
- [ ] Test multi-turn conversations: send two related messages and verify the bot remembers context

### Concepts to Study
- In-memory state in a Node.js service (and its limitations)
- LangChain.js `ConversationChain` and memory classes

---

## Phase 4 — File Upload Endpoint

**Goal:** Accept `.pdf` and `.txt` file uploads via `POST /upload`.

### Steps

- [ ] Install Multer (NestJS's built-in file handling)
  ```bash
  npm install @nestjs/platform-express multer
  npm install -D @types/multer
  ```
- [ ] Create an `upload` module, controller, and service
  ```bash
  nest generate module upload
  nest generate controller upload
  nest generate service upload
  ```
- [ ] In `upload.controller.ts`, use `@UseInterceptors(FileInterceptor(...))` to handle multipart uploads
- [ ] Save uploaded files temporarily to a local `uploads/` directory
- [ ] In `upload.service.ts`, read the file and pass it to the RAG ingestion pipeline (Phase 5)

### Concepts to Study
- NestJS **Interceptors** and how `FileInterceptor` works
- Multipart form data vs JSON bodies
- File system access in Node.js (`fs/promises`)

---

## Phase 5 — RAG with LangChain.js and Chroma

**Goal:** Load uploaded documents into a Chroma vector store and use them for retrieval.

### Steps

- [ ] Install RAG dependencies
  ```bash
  npm install chromadb @langchain/community
  npm install pdf-parse
  ```
- [ ] Create a `rag` service (`nest generate service rag`)
- [ ] In `rag.service.ts`:
  - Load `.txt` files with `TextLoader`
  - Load `.pdf` files with `PDFLoader`
  - Split documents with `RecursiveCharacterTextSplitter`
  - Embed and store chunks in Chroma using `OpenAIEmbeddings`
- [ ] Update `chat.service.ts` to:
  - Query the Chroma vector store for relevant chunks
  - Pass those chunks as context to the LLM
  - Use `RetrievalQAChain` or a custom prompt

### Concepts to Study
- What is **RAG** (Retrieval-Augmented Generation)?
- How vector embeddings and similarity search work
- LangChain.js chains: `RetrievalQAChain`

---

## Phase 6 — CORS and Frontend Integration

**Goal:** Allow the existing Next.js frontend to talk to your NestJS backend.

### Steps

- [ ] Enable CORS in `main.ts`
  ```typescript
  app.enableCors({ origin: 'http://localhost:3000' });
  ```
- [ ] Verify the frontend's API URL points to `http://localhost:3001` (or whichever port NestJS uses)
- [ ] Do a full end-to-end test: open the frontend, send a message, upload a file, and confirm RAG works

---

## Phase 7 — Polish and Best Practices

**Goal:** Write backend code you'd actually be proud to show.

### Steps

- [ ] Add **global validation pipe** in `main.ts`
  ```typescript
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  ```
- [ ] Add proper **error handling** with NestJS exception filters
- [ ] Add basic **logging** with NestJS's built-in Logger
- [ ] Write at least one **unit test** for the chat service (`*.spec.ts` files are already generated)
  ```bash
  npm run test
  ```
- [ ] Document your endpoints with **Swagger**
  ```bash
  npm install @nestjs/swagger
  ```

---

## Suggested File Structure (End State)

```
chatapp-backend/
├── src/
│   ├── chat/
│   │   ├── chat.module.ts
│   │   ├── chat.controller.ts
│   │   ├── chat.service.ts
│   │   └── dto/
│   │       └── chat.dto.ts
│   ├── upload/
│   │   ├── upload.module.ts
│   │   ├── upload.controller.ts
│   │   └── upload.service.ts
│   ├── rag/
│   │   ├── rag.module.ts
│   │   └── rag.service.ts
│   ├── app.module.ts
│   └── main.ts
├── uploads/           ← temporary file storage
├── chroma-db/         ← persisted vector store
├── .env
└── package.json
```

---

## Quick Reference: Python → NestJS Mapping

| Python/FastAPI concept | NestJS equivalent |
|---|---|
| `@app.post("/chat")` | `@Post('chat')` on a controller method |
| `BaseModel` (Pydantic) | DTO class with `class-validator` decorators |
| `python-dotenv` | `@nestjs/config` with `ConfigModule` |
| Service function | `@Injectable()` service class |
| `UploadFile` param | `@UploadedFile()` with `FileInterceptor` |
| `__init__.py` module | `*.module.ts` with `@Module({})` |

---

## Learning Resources

- [NestJS Official Docs](https://docs.nestjs.com)
- [LangChain.js Docs](https://js.langchain.com)
- [NestJS Fundamentals Course (free)](https://courses.nestjs.com) — official and excellent
- [ChromaDB JS Client](https://docs.trychroma.com/getting-started)