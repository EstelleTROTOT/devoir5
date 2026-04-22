fetch("http://localhost:3000/taches")
  .then(response => response.json())
  .then(tasks => {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      // LEFT (checkbox + titre)
      const left = document.createElement("div");
      left.className = "d-flex align-items-center";

      // Checkbox
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "form-check-input me-2";
      checkbox.checked = task.estTerminee;

      // Quand on clique → PATCH
      checkbox.addEventListener("change", () => {
        fetch(`http://localhost:3000/taches/${task.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            estTerminee: checkbox.checked
          })
        })
        .then(() => {
          location.reload();
        })
        .catch(err => console.error(err));
      });
      document.getElementById("titreInput").value = "";
      // Texte
      const text = document.createElement("span");
      text.textContent = task.titre;

      // Style si terminé
      if (task.estTerminee) {
        text.style.textDecoration = "line-through";
        text.style.opacity = "0.6";
      }

      left.appendChild(checkbox);
      left.appendChild(text);

      // RIGHT (badge + delete)
      const right = document.createElement("div");

      if (task.estTerminee) {
        const badge = document.createElement("span");
        badge.className = "badge bg-success me-2";
        badge.textContent = "Terminée";
        right.appendChild(badge);
      }

      const btnDelete = document.createElement("button");
      btnDelete.className = "btn btn-danger btn-sm";
      btnDelete.textContent = "Supprimer";

      btnDelete.addEventListener("click", () => {
        fetch(`http://localhost:3000/taches/${task.id}`, {
          method: "DELETE"
        }).then(() => location.reload());
      });

      right.appendChild(btnDelete);

      li.appendChild(left);
      li.appendChild(right);

      list.appendChild(li);
    });
  })
  .catch(error => console.error(error));

  // Ajouter une tâche
document.getElementById("addBtn").addEventListener("click", () => {
  const titre = document.getElementById("titreInput").value;

  if (!titre) {
    alert("Entre un titre");
    return;
  }

  fetch("http://localhost:3000/taches", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: Date.now(), // id unique simple
      titre: titre,
      description: "Ajout depuis le front",
      estTerminee: false
    })
  })
  .then(() => {
    location.reload();
  })
  .catch(err => console.error(err));
});