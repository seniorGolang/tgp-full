package webui

import (
	"io"
	"net/http"
	"net/http/httptest"
	"os/exec"
	"strings"
	"testing"

	"github.com/gofiber/fiber/v2"
)

func TestMountServesIndex(t *testing.T) {

	app := fiber.New()
	Mount(app)

	req := httptest.NewRequest(http.MethodGet, Prefix, nil)
	resp, err := app.Test(req, -1)
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status=%d", resp.StatusCode)
	}
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		t.Fatalf("read body: %v", err)
	}
	if !strings.Contains(string(body), "tgp-full") {
		t.Fatalf("index html missing brand")
	}
	if !strings.Contains(string(body), "/playground/app.js") {
		t.Fatalf("index html missing app.js")
	}
	if strings.Contains(string(body), `class="links"`) {
		t.Fatalf("index html still has header links nav")
	}
	if strings.Contains(string(body), "tg v3") {
		t.Fatalf("index html still has old link label")
	}
}

func TestMountServesBundle(t *testing.T) {

	app := fiber.New()
	Mount(app)

	req := httptest.NewRequest(http.MethodGet, Prefix+"/app.js", nil)
	resp, err := app.Test(req, -1)
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status=%d", resp.StatusCode)
	}
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		t.Fatalf("read body: %v", err)
	}
	if len(body) < 100 {
		t.Fatalf("bundle too small: %d", len(body))
	}
	text := string(body)
	if !strings.Contains(text, "Tool Gateway (tg)") {
		t.Fatalf("bundle missing Tool Gateway link label")
	}
	if !strings.Contains(text, "tgp-go plugins") {
		t.Fatalf("bundle missing tgp-go plugins link label")
	}
	if !strings.Contains(text, "side-links") {
		t.Fatalf("bundle missing side-links class")
	}
	if !strings.Contains(text, "HeaderRequired(ctx context.Context, token string)") {
		t.Fatalf("bundle missing Go method signature in contract snippet")
	}
	if strings.Contains(text, "item.annotation") {
		t.Fatalf("bundle still references annotation field")
	}
	if strings.Contains(text, `id: "entity-1"`) {
		t.Fatalf("bundle still has invalid sampleEntity id")
	}
	if !strings.Contains(text, "550e8400-e29b-41d4-a716-446655440000") {
		t.Fatalf("bundle missing UUID fixture")
	}
	if !strings.Contains(text, "streamText") {
		t.Fatalf("bundle missing streamText panel state")
	}
	if !strings.Contains(text, "demo: \"stream\"") {
		t.Fatalf("bundle missing stream demo markers")
	}
	if !strings.Contains(text, "AbortController") {
		t.Fatalf("bundle missing AbortController for stream cancel")
	}
	if !strings.Contains(text, "enumsHTTP") {
		t.Fatalf("bundle missing enumsHTTP client calls")
	}
	if !strings.Contains(text, "id: \"Enums\"") {
		t.Fatalf("bundle missing Enums contract")
	}
}

func TestMountServesStyles(t *testing.T) {

	app := fiber.New()
	Mount(app)

	req := httptest.NewRequest(http.MethodGet, Prefix+"/styles.css", nil)
	resp, err := app.Test(req, -1)
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status=%d", resp.StatusCode)
	}
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		t.Fatalf("read body: %v", err)
	}
	if !strings.Contains(string(body), "--accent") {
		t.Fatalf("styles missing theme tokens")
	}
	css := string(body)
	if strings.Contains(css, "max-width: 980px") {
		t.Fatalf("main still has fixed max-width")
	}
	if !strings.Contains(css, ".side-links") {
		t.Fatalf("styles missing side-links")
	}
	if !strings.Contains(css, ".panels.stream") {
		t.Fatalf("styles missing stream panels layout")
	}
	if !strings.Contains(css, "min-width: 0") {
		t.Fatalf("styles missing adaptive main min-width")
	}
}

func TestMountServesFont(t *testing.T) {

	app := fiber.New()
	Mount(app)

	req := httptest.NewRequest(http.MethodGet, Prefix+"/fonts/ibm-plex-sans-latin-400-normal.woff2", nil)
	resp, err := app.Test(req, -1)
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status=%d", resp.StatusCode)
	}
}

func TestMountMissingAsset(t *testing.T) {

	app := fiber.New()
	Mount(app)

	req := httptest.NewRequest(http.MethodGet, Prefix+"/missing.nope", nil)
	resp, err := app.Test(req, -1)
	if err != nil {
		t.Fatalf("request failed: %v", err)
	}
	defer func() { _ = resp.Body.Close() }()
	if resp.StatusCode != http.StatusNotFound {
		t.Fatalf("status=%d, want 404", resp.StatusCode)
	}
}

func TestWebuiVerify(t *testing.T) {

	cmd := exec.Command("node", "verify.mjs")
	cmd.Dir = "."
	out, err := cmd.CombinedOutput()
	if err != nil {
		t.Fatalf("webui verify failed: %v\n%s", err, out)
	}
}
