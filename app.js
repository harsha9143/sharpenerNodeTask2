const http = require("http");
const fs = require("fs");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>`);
    res.write(`
    <form action="/message" method="POST">
      <input type="text" name="username" /><br /><br />
      <button type="submit">submit</button>
    </form>
  </body>
</html>
`);
  } else if (req.url === "/message" && req.method === "POST") {
    const body = [];
    req.on("data", (chunks) => {
      body.push(chunks);
    });
    req.on("end", () => {
      const fullBody = Buffer.concat(body).toString();
      fs.writeFile("sample.txt", fullBody.split("=")[1], (err) => {
        res.statusCode = 302;
        res.setHeader("Location", "/");
      });
    });
  }
});

PORT = 3001;

server.listen(PORT, () => {
  console.log(`connection eshtablished successfully http://localhost:${PORT}`);
});
