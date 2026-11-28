const API_URL = "http://localhost:3000/students";

export async function getStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement");
  }
  const data = await response.json();
  return data;
}

export async function getStudentById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Étudiant introuvable");
  }
  return await response.json();
}

export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout");
  }
  return await response.json();
}

export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de la modification");
  }
  return await response.json();
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error("Erreur lors de la suppression");
  }
}