package server

import (
	"github.com/go-kratos/kratos/v3/transport/http"

	healthv1 "things-cccc/gen/go/health/v1"
)

func NewHTTPServer(health healthv1.HealthServiceHTTPServer) *http.Server {
	srv := http.NewServer(http.Address(":8000"))
	healthv1.RegisterHealthServiceHTTPServer(srv, health)
	return srv
}
