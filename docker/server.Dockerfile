FROM golang:1.27.5
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY cmd/ cmd/
COPY internal/ internal/
COPY gen/go/ gen/go/
CMD ["sh", "-ec", "go build -o /usr/local/bin/server ./cmd/server && exec /usr/local/bin/server"]
