const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

const NOTES_DIR = path.join(__dirname, "notes");

app.get("/", async (req, res) => {

    const files = await fs.readdir(NOTES_DIR);

    res.render("index", {
        files: files
    });
});

app.post("/save", async (req, res) => {

    const filename = path.basename(req.body.filename);
    const content = req.body.content;

    const filePath = path.join(NOTES_DIR, filename);

    await fs.writeFile(filePath, content);

    res.redirect("/");
});

app.get("/notes/:name", async (req, res) => {

    const filename = path.basename(req.params.name);

    const filePath = path.join(NOTES_DIR, filename);

    try {

        const content = await fs.readFile(filePath, "utf8");

        res.render("note", {
            filename: filename,
            content: content
        });

    } catch {

        res.status(404).send("Note not found");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});