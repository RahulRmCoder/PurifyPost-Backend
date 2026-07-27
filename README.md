# PurifyPost Backend

Serverless API for PurifyPost, a social-media moderation tool. It analyzes text for toxicity, generates cleaner rewrites, extracts text from images with OCR, and stores moderation results in MongoDB.

Built as Node.js serverless functions for [Vercel](https://vercel.com/).

## Features

- AI toxicity analysis: score, sentiment, flagged words, category scores, and a clean rewrite
- Text rewriting in multiple styles
- Image OCR through OCR.space, followed by toxicity analysis
- MongoDB persistence and comment CRUD endpoints

## Stack

- Node.js serverless functions (Vercel)
- MongoDB Atlas and Mongoose
- Google Gemini API
- OCR.space API

## Prerequisites

- Node.js 18+
- MongoDB connection string
- Google Gemini API key
- OCR.space API key (required for image upload)
- Vercel CLI for local development and deployment

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
   GEMINI_API_KEY=your_gemini_api_key
   OCR_SPACE_API_KEY=your_ocr_space_api_key
   NODE_ENV=development
   FRONTEND_URL=http://localhost:8080
   PORT=3000
   ```

3. Start the local serverless environment:

   ```bash
   npx vercel dev
   ```

   By default, the API is available at `http://localhost:3000`.

## API reference

All endpoints return JSON and support CORS preflight requests.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health and service metadata |
| `GET` | `/api/test-db` | Verifies MongoDB connectivity |
| `POST` | `/api/comment/moderate` | Analyzes text and saves a moderation record |
| `POST` | `/api/comment/add` | Creates a moderation record from supplied data |
| `GET` | `/api/comment/list` | Lists records with pagination and sorting |
| `GET` | `/api/comment?id=<id>` | Gets one record |
| `PUT` | `/api/comment/update?id=<id>` | Updates one record |
| `DELETE` | `/api/comment/delete?id=<id>` | Deletes one record |
| `POST` | `/api/rewrite` | Rewrites text in a selected style |
| `POST` | `/api/upload` | Extracts text from a base64 image and moderates it |

### Moderate text

`POST /api/comment/moderate`

```json
{
  "text": "Your post text goes here",
  "userId": "user-123"
}
```

The response includes `toxicityScore` (0-100), `sentiment`, `toxicWords`, category scores, and `suggestedRewrite`.

### Rewrite text

`POST /api/rewrite`

```json
{
  "text": "Please improve this sentence.",
  "style": "professional",
  "userId": "user-123"
}
```

Supported styles: `formal`, `creative`, `simple`, `short`, `expanded`, `friendly`, `professional`, and `grammar`. An unrecognized or omitted style uses `formal`.

### Upload an image

`POST /api/upload`

```json
{
  "image": "data:image/png;base64,iVBORw0KGgoAAAANS...",
  "userId": "user-123"
}
```

The image must be a base64 data URI. PNG, JPEG, WebP, and GIF are handled. The API uses OCR.space to extract text, analyzes it, and saves the result.

### List comments

`GET /api/comment/list?page=1&limit=10&sortBy=createdAt&order=desc`

- `page`: page number (default: `1`)
- `limit`: records per page (default: `10`)
- `sortBy`: document field to sort (default: `createdAt`)
- `order`: `asc` or `desc` (default: `desc`)

## Deployment

1. Import the repository into Vercel or link it with `npx vercel`.
2. Configure `MONGODB_URI`, `GEMINI_API_KEY`, and `OCR_SPACE_API_KEY` as Vercel environment variables.
3. Deploy:

   ```bash
   npx vercel --prod
   ```

## Security

- Never commit API keys or MongoDB credentials. Keep `.env` local and configure production secrets in Vercel.
- If credentials were committed or shared in an example configuration file, revoke and replace them immediately.
- The current API allows every CORS origin. Restrict allowed origins before deploying a private production API.

## Project structure

```text
api/       Vercel API routes
config/    Gemini client configuration
db/        MongoDB connection helper
models/    Mongoose schemas
utils/     OCR, moderation, and rewriting helpers
```

## License

MIT, as declared in `package.json`.
