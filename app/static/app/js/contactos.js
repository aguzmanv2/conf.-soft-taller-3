const apiBaseUrl = window.CONTACTOS_API_URL;
const tableBody = document.getElementById("contactosTableBody");
const totalCount = document.getElementById("totalCount");
const statusMessage = document.getElementById("statusMessage");
const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const form = document.getElementById("contactoForm");
const contactoIdInput = document.getElementById("contactoId");
const nombresInput = document.getElementById("nombres");
const apellidosInput = document.getElementById("apellidos");
const telefonoInput = document.getElementById("telefono");
const edadInput = document.getElementById("edad");
const correoInput = document.getElementById("correo_electronico");
const openCreateModalBtn = document.getElementById("openCreateModal");
const closeModalBtn = document.getElementById("closeModal");
const cancelModalBtn = document.getElementById("cancelModal");

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop().split(";").shift();
  }
  return "";
}

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? "#9d5d5d" : "#7ba89f";
}

function openModal(mode = "create", contacto = null) {
  form.reset();
  contactoIdInput.value = "";
  modalTitle.textContent = mode === "edit" ? "Editar contacto" : "Nuevo contacto";

  if (contacto) {
    contactoIdInput.value = contacto.id;
    nombresInput.value = contacto.nombres ?? "";
    apellidosInput.value = contacto.apellidos ?? "";
    telefonoInput.value = contacto.telefono ?? "";
    edadInput.value = contacto.edad ?? "";
    correoInput.value = contacto.correo_electronico ?? "";
  }

  modalOverlay.classList.remove("hidden");
  nombresInput.focus();
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  form.reset();
  contactoIdInput.value = "";
}

function renderRows(contactos) {
  totalCount.textContent = `${contactos.length} registro${contactos.length === 1 ? "" : "s"}`;

  if (!contactos.length) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-state">Todavia no hay contactos guardados.</td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = contactos
    .map(
      (contacto) => `
        <tr>
          <td>${contacto.nombres}</td>
          <td>${contacto.apellidos}</td>
          <td>${contacto.telefono}</td>
          <td>${contacto.edad}</td>
          <td>${contacto.correo_electronico}</td>
          <td>
            <div class="actions">
              <button class="secondary-btn" type="button" data-action="edit" data-id="${contacto.id}">Editar</button>
              <button class="danger-btn" type="button" data-action="delete" data-id="${contacto.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

async function loadContactos() {
  try {
    const response = await fetch(apiBaseUrl, {
      headers: {
        Accept: "application/json",
      },
    });
    const data = await response.json();
    renderRows(data.results ?? []);
    setStatus("Contactos cargados correctamente.");
  } catch (error) {
    console.error(error);
    setStatus("No se pudieron cargar los contactos.", true);
  }
}

async function saveContacto(event) {
  event.preventDefault();

  const contactoId = contactoIdInput.value;
  const payload = {
    nombres: nombresInput.value.trim(),
    apellidos: apellidosInput.value.trim(),
    telefono: telefonoInput.value.trim(),
    edad: Number(edadInput.value),
    correo_electronico: correoInput.value.trim(),
  };

  const method = contactoId ? "PATCH" : "POST";
  const url = contactoId ? `${apiBaseUrl}${contactoId}/` : apiBaseUrl;

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken"),
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      const firstErrorKey = Object.keys(errorData.errors ?? {})[0];
      const errorText = firstErrorKey ? errorData.errors[firstErrorKey][0] : "No se pudo guardar el contacto.";
      throw new Error(errorText);
    }

    closeModal();
    await loadContactos();
    setStatus(contactoId ? "Contacto actualizado correctamente." : "Contacto creado correctamente.");
  } catch (error) {
    console.error(error);
    setStatus(error.message, true);
  }
}

async function deleteContacto(id) {
  const confirmed = window.confirm("Quieres eliminar este contacto?");
  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(`${apiBaseUrl}${id}/`, {
      method: "DELETE",
      headers: {
        "X-CSRFToken": getCookie("csrftoken"),
        Accept: "application/json",
      },
    });

    if (!response.ok && response.status !== 204) {
      throw new Error("No se pudo eliminar el contacto.");
    }

    await loadContactos();
    setStatus("Contacto eliminado correctamente.");
  } catch (error) {
    console.error(error);
    setStatus(error.message, true);
  }
}

async function editContacto(id) {
  try {
    const response = await fetch(`${apiBaseUrl}${id}/`, {
      headers: {
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("No se pudo obtener el contacto.");
    }
    const data = await response.json();
    openModal("edit", data.contacto);
  } catch (error) {
    console.error(error);
    setStatus(error.message, true);
  }
}

tableBody.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "edit") {
    await editContacto(id);
  }

  if (action === "delete") {
    await deleteContacto(id);
  }
});

openCreateModalBtn.addEventListener("click", () => openModal("create"));
closeModalBtn.addEventListener("click", closeModal);
cancelModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});
form.addEventListener("submit", saveContacto);

loadContactos();
