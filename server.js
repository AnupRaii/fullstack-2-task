const http = require("http");
const fs = require("fs");

const PORT = 3000;
const FILE_NAME = "notes.txt";

const server = http.createServer((req, res) => {

    const myUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = myUrl.pathname;
    const note = myUrl.searchParams.get("note");

    if (pathname === "/add") {

        if (!note) {
            res.writeHead(400);
            res.end("400 Bad Request");
            return;
        }

        fs.appendFile(FILE_NAME, note + "\n", (err) => {
            if (err) {
                res.writeHead(500);
                res.end("Server Error");
                return;
            }

            res.end("Note Added Successfully");
        });
    }

    else if (pathname === "/notes") {

        fs.readFile(FILE_NAME, "utf8", (err, data) => {

            if (err || data.trim() === "") {
                res.end("No Notes Found");
                return;
            }

            res.end(data);
        });
    }

    else if (pathname === "/clear") {

        fs.writeFile(FILE_NAME, "", () => {
            res.end("All Notes Cleared");
        });
    }

    else {
        res.writeHead(404);
        res.end("Route Not Found");
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
})
