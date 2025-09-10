function salvarRole() {
  const input = document.getElementById("inputRole");
  const texto = input.value;

  if (texto.trim() === "") return;

  let roles = JSON.parse(localStorage.getItem("roles")) || [];

  roles.push(texto);
  localStorage.setItem("roles", JSON.stringify(roles));

  input.value = "";
  mostrarRoles();
}

function mostrarRoles() {
  const lista = document.getElementById("listaRoles");
  lista.innerHTML = "";

  let roles = JSON.parse(localStorage.getItem("roles")) || [];

  roles.forEach((role, index) => {
    const li = document.createElement("li");
    li.textContent = role;
    lista.appendChild(li);
  });
}

// Mostrar os rolês ao abrir a página
mostrarRoles();
