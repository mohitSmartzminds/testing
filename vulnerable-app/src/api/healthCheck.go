package api

import (
	"fmt"
	"math/rand"
	"net/http"
)

// RG-QLT-007: Predictable PRNG (math/rand instead of crypto/rand) for security token (CWE-338)
func GenerateApiNonce() string {
	return fmt.Sprintf("nonce-%d", rand.Int63())
}

// RG-APP-024: Reflected XSS in Go HTTP handler via unescaped Fprintf (CWE-79)
func BannerHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	name := r.URL.Query().Get("name")
	fmt.Fprintf(w, "<div>Welcome, %s</div>", name)
}
