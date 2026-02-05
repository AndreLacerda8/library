FROM node:22-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
# RUN pnpm build
# RUN pnpm run drizzle:generate
# RUN pnpm run drizzle:migrate

CMD ["sh", "-c", "pnpm run drizzle:push && pnpm dev"]
