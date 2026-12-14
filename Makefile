COMPOSE := docker compose -f docker/compose.yaml
RUN := $(COMPOSE) run --rm --build --no-deps -T

.PHONY: dev down generate build test lint

dev:
	$(COMPOSE) up --build --wait

down:
	$(COMPOSE) down

generate:
	$(RUN) proto generate

build:
	$(RUN) -v "$(CURDIR)/bin:/out" server go build -o /out/server ./cmd/server
	$(RUN) -v "$(CURDIR)/web/dist:/src/web/dist" web pnpm build

test:
	$(RUN) server go test ./...
	$(RUN) web pnpm typecheck

lint:
	$(RUN) proto lint
	$(RUN) server go vet ./...
	$(RUN) web pnpm lint
