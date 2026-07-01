const COLORS = [
  "#6366f1","#f59e0b","#ec4899","#10b981",
  "#8b5cf6","#ef4444","#0ea5e9","#f97316"
];

// ── STATE ──
let users = [];          // starts EMPTY
let editUser = null;
let deleteTargetId = null;
let colorIndex = 0;
let toastTimer = null;

// ── HELPERS ──
function getInitials(name) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

function getSearch() {
  return document.getElementById("searchInput").value.toLowerCase();
}

function filtered() {
  const q = getSearch();
  return users.filter(u =>
    u.name.toLowerCase().includes(q) ||
    (u.role || "").toLowerCase().includes(q)
  );
}

function uniqueRoles() {
  return [...new Set(users.map(u => u.role).filter(Boolean))].length;
}

// ── TOAST ──
function showToast(msg, type = "success") {
  const el = document.getElementById("toast");
  el.textContent = (type === "error" ? "🗑 " : "✓ ") + msg;
  el.style.background = type === "error" ? "#ef4444" : "#10b981";
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.display = "none"; }, 2800);
}

// ── DELETE MODAL ──
function openDeleteModal(id) {
  deleteTargetId = id;
  document.getElementById("deleteModal").classList.add("show");
}
function closeDeleteModal() {
  deleteTargetId = null;
  document.getElementById("deleteModal").classList.remove("show");
}
function confirmDelete() {
  if (deleteTargetId === null) return;
  users = users.filter(u => u.id !== deleteTargetId);
  closeDeleteModal();
  showToast("User deleted.", "error");
  renderDashboard();
}

// ── NAVIGATION ──
function goBack() {
  document.getElementById("dashboardPage").style.display = "block";
  document.getElementById("formPage").style.display = "none";
  document.getElementById("navDashboard").classList.add("active");
  document.getElementById("navAdd").classList.remove("active");
  editUser = null;
  renderDashboard();
}

function goAdd() {
  editUser = null;
  openForm();
}

function goEdit(id) {
  editUser = users.find(u => u.id === id) || null;
  openForm();
}

function openForm() {
  document.getElementById("dashboardPage").style.display = "none";
  document.getElementById("formPage").style.display = "block";
  document.getElementById("navDashboard").classList.remove("active");
  document.getElementById("navAdd").classList.add("active");

  const isEdit = !!editUser;
  document.getElementById("breadCurrent").textContent = isEdit ? "Edit User" : "Add User";
  document.getElementById("formHeaderIcon").textContent = isEdit ? "✏️" : "👤";
  document.getElementById("formTitle").textContent = isEdit ? "Edit User" : "Add New User";
  document.getElementById("formSubtitle").textContent = isEdit
    ? "Editing " + editUser.name
    : "Fill in the details below";
  document.getElementById("saveBtn").textContent = isEdit ? "💾 Save Changes" : "✅ Add User";

  const nameInput = document.getElementById("nameInput");
  const roleInput = document.getElementById("roleInput");
  nameInput.value = isEdit ? editUser.name : "";
  roleInput.value = isEdit ? editUser.role : "";

  document.getElementById("previewRow").classList.remove("show");
  document.getElementById("saveBtn").classList.remove("enabled");

  if (isEdit && editUser.name.trim()) {
    updatePreview(editUser.name, editUser.role, editUser.colorIdx);
    document.getElementById("saveBtn").classList.add("enabled");
  }

  setTimeout(() => nameInput.focus(), 50);
}

// ── FORM LOGIC ──
function onNameInput() {
  const name = document.getElementById("nameInput").value;
  const role = document.getElementById("roleInput").value;
  const idx = editUser ? editUser.colorIdx : colorIndex;
  if (name.trim()) {
    updatePreview(name, role, idx);
    document.getElementById("saveBtn").classList.add("enabled");
  } else {
    document.getElementById("previewRow").classList.remove("show");
    document.getElementById("saveBtn").classList.remove("enabled");
  }
}

function onRoleInput() {
  const name = document.getElementById("nameInput").value;
  const role = document.getElementById("roleInput").value;
  if (name.trim()) {
    const idx = editUser ? editUser.colorIdx : colorIndex;
    updatePreview(name, role, idx);
  }
}

function updatePreview(name, role, colorIdx) {
  const color = COLORS[colorIdx % COLORS.length];
  const av = document.getElementById("previewAvatar");
  av.style.background = color;
  av.textContent = getInitials(name);
  document.getElementById("previewName").textContent = name;
  document.getElementById("previewRole").textContent = role || "Member";
  document.getElementById("previewRow").classList.add("show");
}

function onEnter(e) {
  if (e.key === "Enter") handleSave();
}

function handleSave() {
  const name = document.getElementById("nameInput").value.trim();
  const role = document.getElementById("roleInput").value.trim();
  if (!name) return;

  if (editUser) {
    users = users.map(u => u.id === editUser.id ? { ...u, name, role: role || "Member" } : u);
    showToast("User updated!");
  } else {
    users.push({ id: Date.now(), name, role: role || "Member", colorIdx: colorIndex });
    colorIndex = (colorIndex + 1) % COLORS.length;
    showToast("User added!");
  }
  goBack();
}

// ── SEARCH ──
function onSearch() {
  const val = document.getElementById("searchInput").value;
  document.getElementById("clearBtn").style.display = val ? "block" : "none";
  renderDashboard();
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("clearBtn").style.display = "none";
  renderDashboard();
}

// ── RENDER DASHBOARD ──
function renderDashboard() {
  const list = filtered();
  const q = getSearch();

  // Stats
  document.getElementById("statTotal").textContent = users.length;
  document.getElementById("statShowing").textContent = list.length;
  document.getElementById("statRoles").textContent = uniqueRoles();
  document.getElementById("navBadge").textContent = users.length + (users.length === 1 ? " user" : " users");

  // Table header
  document.getElementById("tableHead").style.display = list.length > 0 ? "flex" : "none";

  const ul = document.getElementById("userList");
  ul.innerHTML = "";

  if (list.length === 0) {
    document.getElementById("emptyState").style.display = "block";
    if (q) {
      document.getElementById("emptyIcon").textContent = "🔎";
      document.getElementById("emptyTitle").textContent = "No results found";
      document.getElementById("emptySub").textContent = "Try a different term.";
      document.getElementById("emptyBtn").style.display = "none";
    } else {
      document.getElementById("emptyIcon").textContent = "👥";
      document.getElementById("emptyTitle").textContent = "No users yet";
      document.getElementById("emptySub").textContent = 'Click "Add User" to get started.';
      document.getElementById("emptyBtn").style.display = "inline-block";
    }
  } else {
    document.getElementById("emptyState").style.display = "none";
    list.forEach(user => {
      const color = COLORS[(user.colorIdx ?? 0) % COLORS.length];
      const li = document.createElement("li");
      li.className = "list-item";
      li.innerHTML = `
        <div class="avatar" style="background:${color}">${getInitials(user.name)}</div>
        <div class="user-name-col">
          <div class="user-name">${user.name}</div>
        </div>
        <div class="role-col">
          <span class="role-badge" style="background:${color}20;color:${color}">${user.role || "Member"}</span>
        </div>
        <div class="action-col">
          <button class="edit-btn" onclick="goEdit(${user.id})">✏️ Edit</button>
          <button class="delete-btn" onclick="openDeleteModal(${user.id})">🗑</button>
        </div>
      `;
      ul.appendChild(li);
    });
  }
}

// ── INIT (empty — no default users) ──
renderDashboard();
