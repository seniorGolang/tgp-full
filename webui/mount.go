package webui

import (
	"embed"
	"io/fs"

	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/static"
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
	app.Use(Prefix, static.New("/", static.Config{
		FS:     sub,
		Browse: false,
		ModifyResponse: func(ctx fiber.Ctx) error {
			// Статика без content-hash в имени файла: ревалидация обязательна
			// (no-cache), иначе rebuild бинарника не доходит до браузеров.
			ctx.Set(fiber.HeaderCacheControl, "no-cache")
			return nil
		},
	}))
}

func sendIndex(ctx fiber.Ctx) (err error) {

	var body []byte
	if body, err = distFS.ReadFile("dist/index.html"); err != nil {
		return
	}
	ctx.Set(fiber.HeaderContentType, "text/html; charset=utf-8")
	ctx.Set(fiber.HeaderCacheControl, "no-cache")
	return ctx.Send(body)
}
