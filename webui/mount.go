package webui

import (
	"embed"
	"io/fs"
	"net/http"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/filesystem"
)

//go:embed all:dist
var distFS embed.FS

const Prefix = "/playground"

func Mount(app *fiber.App) {

	sub, err := fs.Sub(distFS, "dist")
	if err != nil {
		panic(err)
	}

	app.Get(Prefix, sendIndex)
	app.Use(Prefix, filesystem.New(filesystem.Config{
		Root:   http.FS(sub),
		Browse: false,
	}))
}

func sendIndex(ctx *fiber.Ctx) (err error) {

	var body []byte
	if body, err = distFS.ReadFile("dist/index.html"); err != nil {
		return
	}
	ctx.Set(fiber.HeaderContentType, "text/html; charset=utf-8")
	return ctx.Send(body)
}
