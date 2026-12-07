import { Router } from "express";
import { parseId, valideazaOpera } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let opere = [
    {
        id: 1,
        titlu: "Starry Night",
        expusa: true,
        tip: "Painting",
        categorie: "Modern",
        administrator: "Teodora Moraru",
        artist: "Vincent van Gogh",
        an: 1889,
        imagine: "/noaptea_instelata.jpg",
    },
    {
        id: 2,
        titlu: "The Thinker",
        expusa: false,
        tip: "Sculpture",
        categorie: "Classic",
        administrator: "Teodora Moraru",
        artist: "Auguste Rodin",
        an: 1902,
        imagine: "/ganditorul.jpg",
    },
    {
        id: 3,
        titlu: "Autumn Landscape",
        expusa: true,
        tip: "Photography",
        categorie: "Contemporary",
        administrator: "Teodora Moraru",
        artist: "Ansel Adams",
        an: 1942,
        imagine: "/peisaj_de_toamna.jpg",
    },
    {
        id: 4,
        titlu: "Girl with a Pearl Earring",
        expusa: true,
        tip: "Painting",
        categorie: "Baroque",
        administrator: "Teodora Moraru",
        artist: "Johannes Vermeer",
        an: 1665,
        imagine: "/fata_cercel.jpg",
    },
    {
        id: 5,
        titlu: "The Persistence of Memory",
        expusa: true,
        tip: "Painting",
        categorie: "Surrealism",
        administrator: "Teodora Moraru",
        artist: "Salvador Dalí",
        an: 1931,
        imagine: "/persistenta_memoriei.jpg",
    },
];
let nextId = 6;

// Validează :id și găsește opera, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
    const id = parseId(req.params.id);

    if (!id) {
        res.status(400).json({ error: "Id invalid" });
        return -1;
    }

    const index = opere.findIndex((o) => o.id === id);

    if (index === -1) {
        res.status(404).json({ error: "Opera nu există" });
    }

    return index;
}

// GET /opere
router.get("/", (req, res) => {
    res.json(opere);
});

// GET /opere/:id
router.get("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;
    res.json(opere[index]);
});

// POST /opere
router.post("/", (req, res) => {
    const { erori, date } = valideazaOpera(req.body ?? {});

    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    const opera = { id: nextId++, ...date };
    opere.push(opera);
    res.status(201).json(opera);
});

// PATCH /opere/:id (modificare parțială)
router.patch("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;

    const { erori, date } = valideazaOpera(req.body ?? {}, { partial: true });

    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    opere[index] = { ...opere[index], ...date };
    res.json(opere[index]);
});

// DELETE /opere/:id
router.delete("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;

    opere.splice(index, 1);
    res.status(204).end();
});

export default router;
