# --- Build stage ---
FROM node:20-alpine AS build

WORKDIR /app

# copy everything for TS build
COPY . ./

RUN npm ci
RUN npm run build

# --- Runtime stage ---
FROM node:20-alpine AS runtime

WORKDIR /app

# install Postgres client
RUN apk add --no-cache postgresql-client bash

# copy compiled JS + migrations + script
COPY --from=build /app/dist ./dist
COPY --from=build /app/migrations ./migrations
COPY package*.json ./
COPY wait-for-postgres.sh /app/wait-for-postgres.sh

RUN chmod +x /app/wait-for-postgres.sh
RUN npm ci --omit=dev

EXPOSE 3000

# run wait script, migrations, seed, then start app
CMD ["sh", "-c", "/app/wait-for-postgres.sh db && npm run migration:run:prod && npm start"]
