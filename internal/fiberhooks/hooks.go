package fiberhooks

import (
	"github.com/gofiber/fiber/v2"

	"demo/contracts"
)

func PingHandler(ftx *fiber.Ctx, _base contracts.Overrides) (err error) {

	return ftx.JSON(fiber.Map{"message": "pong"})
}

func EchoResponseHandler(ftx *fiber.Ctx, _base contracts.Overrides, text string) (err error) {

	return ftx.JSON(fiber.Map{"echo": text})
}
