package main

import (
	"log"
	"time"

	"github.com/go-kratos/kratos/v3"

	"things-cccc/internal/server"
	"things-cccc/internal/service"
)

func main() {
	const name = "things-cccc"
	health := &service.HealthService{Name: name}
	app := kratos.New(
		kratos.Name(name),
		kratos.Server(server.NewHTTPServer(health)),
		kratos.StopTimeout(5*time.Second),
	)
	if err := app.Run(); err != nil {
		log.Fatal(err)
	}
}
