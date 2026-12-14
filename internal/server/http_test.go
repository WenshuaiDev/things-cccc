package server_test

import (
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"google.golang.org/protobuf/encoding/protojson"

	healthv1 "things-cccc/gen/go/health/v1"
	"things-cccc/internal/server"
	"things-cccc/internal/service"
)

func TestHealthCheck(t *testing.T) {
	srv := server.NewHTTPServer(&service.HealthService{Name: "things-cccc"})
	req := httptest.NewRequest(http.MethodGet, "/api/health", nil)
	rec := httptest.NewRecorder()
	start := time.Now()
	srv.ServeHTTP(rec, req)
	end := time.Now()

	if rec.Code != http.StatusOK {
		t.Fatalf("GET /api/health returned %d: %s", rec.Code, rec.Body)
	}
	var result healthv1.CheckResponse
	if err := protojson.Unmarshal(rec.Body.Bytes(), &result); err != nil {
		t.Fatal(err)
	}
	if result.Status != "ok" || result.Service != "things-cccc" {
		t.Fatalf("unexpected health response: %s", rec.Body)
	}
	timestamp, err := time.Parse(time.RFC3339Nano, result.Time)
	if err != nil || timestamp.Before(start) || timestamp.After(end) {
		t.Fatalf("expected a timestamp within the request, got %q", result.Time)
	}
}
