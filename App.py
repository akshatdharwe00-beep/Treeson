
from http.server import HTTPServer, SimpleHTTPRequestHandler

HOST = "localhost"
PORT = 8000

server = HTTPServer(
    (HOST, PORT),
    SimpleHTTPRequestHandler
)

print("NATURE WORLD is running!")
print("Open http://localhost:8000")

try:
    server.serve_forever()
except KeyboardInterrupt:
    print("Server stopped.")
    server.server_close()
