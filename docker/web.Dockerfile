FROM node:24-bookworm-slim AS base
WORKDIR /src/web
COPY web/package.json ./
RUN npm install --global "$(node -p 'require("./package.json").packageManager')"

FROM base AS dev
COPY web/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY web/ ./
COPY gen/ts/ /src/gen/ts/
CMD ["pnpm", "dev"]
