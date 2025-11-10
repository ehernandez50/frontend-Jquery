const API_URL = "http://localhost:8080/api";

$(document).ready(() => {
  // Navegación entre secciones
  $("#btnUsuarios").click(() => toggleSection("usuariosSection"));
  $("#btnLibros").click(() => toggleSection("librosSection"));


  loadUsuarios();
  loadLibros();


  $("#usuarioForm").submit(function (e) {
    e.preventDefault();
    const usuario = {
      id: $("#usuarioId").val() || null,
      nombre: $("#nombre").val(),
      email: $("#email").val(),
      password: $("#password").val(),
      rol: $("#rol").val()
    };

    const method = usuario.id ? "PUT" : "POST";
    const url = usuario.id ? `${API_URL}/usuarios/${usuario.id}` : `${API_URL}/usuarios`;

    $.ajax({ url, method, contentType: "application/json", data: JSON.stringify(usuario) })
      .done(() => {
        alert("Usuario guardado correctamente");
        $("#usuarioForm")[0].reset();
        $("#usuarioId").val("");
        loadUsuarios();
      })
      .fail(err => alert("Error: " + err.responseText));
  });


  $("#libroForm").submit(function (e) {
    e.preventDefault();
    const libro = {
      id: $("#libroId").val() || null,
      titulo: $("#titulo").val(),
      autor: $("#autor").val(),
      disponible: $("#disponible").is(":checked")
    };

    const method = libro.id ? "PUT" : "POST";
    const url = libro.id ? `${API_URL}/libros/${libro.id}` : `${API_URL}/libros`;

    $.ajax({ url, method, contentType: "application/json", data: JSON.stringify(libro) })
      .done(() => {
        alert("Libro guardado correctamente");
        $("#libroForm")[0].reset();
        $("#libroId").val("");
        loadLibros();
      })
      .fail(err => alert("Error: " + err.responseText));
  });
});

function toggleSection(sectionId) {
  $("section").removeClass("active");
  $(`#${sectionId}`).addClass("active");
}

function loadUsuarios() {
  $.get(`${API_URL}/usuarios`, data => {
    const tbody = $("#usuariosTableBody").empty();
    data.forEach(u => {
      tbody.append(`
        <tr>
          <td>${u.id}</td>
          <td>${u.nombre}</td>
          <td>${u.email}</td>
          <td>${u.rol}</td>
          <td>
            <button class="edit" onclick="editUsuario(${u.id}, '${u.nombre}', '${u.email}', '${u.rol}')">Editar</button>
            <button class="delete" onclick="deleteUsuario(${u.id})">Eliminar</button>
          </td>
        </tr>
      `);
    });
  });
}

function loadLibros() {
  $.get(`${API_URL}/libros`, data => {
    const tbody = $("#librosTableBody").empty();
    data.forEach(l => {
      tbody.append(`
        <tr>
          <td>${l.id}</td>
          <td>${l.titulo}</td>
          <td>${l.autor}</td>
          <td>${l.disponible ? "si" : "no"}</td>
          <td>
            <button class="edit" onclick="editLibro(${l.id}, '${l.titulo}', '${l.autor}', ${l.disponible})">Editar</button>
            <button class="delete" onclick="deleteLibro(${l.id})">Eliminar</button>
          </td>
        </tr>
      `);
    });
  });
}


function editUsuario(id, nombre, email, rol) {
  $("#usuarioId").val(id);
  $("#nombre").val(nombre);
  $("#email").val(email);
  $("#rol").val(rol);
}

function deleteUsuario(id) {
  if (confirm("¿Seguro que quieres eliminar este usuario?")) {
    $.ajax({ url: `${API_URL}/usuarios/${id}`, method: "DELETE" })
      .done(() => loadUsuarios());
  }
}

function editLibro(id, titulo, autor, disponible) {
  $("#libroId").val(id);
  $("#titulo").val(titulo);
  $("#autor").val(autor);
  $("#disponible").prop("checked", disponible);
}

function deleteLibro(id) {
  if (confirm("¿Seguro que quieres eliminar este libro?")) {
    $.ajax({ url: `${API_URL}/libros/${id}`, method: "DELETE" })
      .done(() => loadLibros());
  }
}
