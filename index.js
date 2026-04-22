// Import des modules
const express = require("express");
const cors = require("cors");

const app = express();

// Autoriser les requêtes entre frontend et backend
app.use(cors());

// Middleware pour lire le JSON
app.use(express.json());

// -----------------------------
// Middleware de LOG (OBLIGATOIRE)
// -----------------------------
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Tableau de tâches (stockage en mémoire)
const tasks = [
    {
        id: 1,
        titre: "Faire les courses",
        description: "Acheter du pain et du lait",
        estTerminee: false
    },
    {
        id: 2,
        titre: "Aller à l'éducation cannine",
        description: "Travailler le rappelle",
        estTerminee: true
    }
];

// -----------------------------
// GET /taches (avec filtrage)
// -----------------------------
app.get("/taches", (req, res) => {
    const { statut } = req.query;

    if (!statut) {
        return res.json(tasks);
    }

    let filteredTasks;

    if (statut === "terminee") {
        filteredTasks = tasks.filter(t => t.estTerminee === true);
    } else if (statut === "en-cours") {
        filteredTasks = tasks.filter(t => t.estTerminee === false);
    } else {
        return res.status(400).json({ message: "Paramètre invalide" });
    }

    res.json(filteredTasks);
});

// -----------------------------
// GET /taches/:id
// -----------------------------
app.get("/taches/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Tâche non trouvée" });
    }

    res.json(task);
});

// -----------------------------
// POST /taches
// -----------------------------
app.post("/taches", (req, res) => {
    const { id, titre, description, estTerminee } = req.body;

    if (!titre || !description || typeof estTerminee !== "boolean") {
        return res.status(400).json({ message: "Données invalides" });
    }

    const newTask = { id, titre, description, estTerminee };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// -----------------------------
// PUT /taches/:id
// -----------------------------
app.put("/taches/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { titre, description, estTerminee } = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Tâche non trouvée" });
    }

    task.titre = titre;
    task.description = description;
    task.estTerminee = estTerminee;

    res.json(task);
});

// -----------------------------
// PATCH /taches/:id
// -----------------------------
app.patch("/taches/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { estTerminee } = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Tâche non trouvée" });
    }

    if (typeof estTerminee !== "boolean") {
        return res.status(400).json({ message: "Valeur invalide" });
    }

    task.estTerminee = estTerminee;

    res.json(task);
});

// -----------------------------
// DELETE /taches/:id
// -----------------------------
app.delete("/taches/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Tâche non trouvée" });
    }

    tasks.splice(index, 1);

    res.status(204).send();
});

// -----------------------------
// Lancement serveur
// -----------------------------
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});