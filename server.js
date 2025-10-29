const http = require("http");
const RED = require("node-red");

// Membuat server HTTP
const server = http.createServer();

// Pengaturan Node-RED
const settings = {
  httpAdminRoot: "/",       // halaman editor Node-RED
  httpNodeRoot: "/",        // endpoint flow
  userDir: "./",            // folder kerja
  flowFile: "flows.json",   // file penyimpanan flow
  uiPort: process.env.PORT || 1880  // port yang digunakan Render
};

// Inisialisasi Node-RED
RED.init(server, settings);
server.listen(settings.uiPort);

// Menjalankan Node-RED
RED.start();
