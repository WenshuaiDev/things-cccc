package service

import (
	"context"
	"time"

	healthv1 "things-cccc/gen/go/health/v1"
)

type HealthService struct {
	Name string
}

func (s *HealthService) Check(context.Context, *healthv1.CheckRequest) (*healthv1.CheckResponse, error) {
	return &healthv1.CheckResponse{
		Status:  "ok",
		Service: s.Name,
		Time:    time.Now().UTC().Format(time.RFC3339Nano),
	}, nil
}
