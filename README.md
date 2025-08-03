# Blog Platform API

A RESTful blog API built with Node.js, Express, and MongoDB.

## Features

- CRUD for blog posts
- Validation with Joi
- Comments and tags support
- Search, filter by tags, sort by date
- MongoDB and Mongoose schema
- Modular architecture

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

Refer to `.env.example`.

## Endpoints

- `POST /api/blogs`
- `GET /api/blogs`
- `GET /api/blogs/:id`
- `PUT /api/blogs/:id`
- `DELETE /api/blogs/:id`
