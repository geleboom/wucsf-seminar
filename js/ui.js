export function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

export function showStatus(message, isSuccess) {
  const statusMsg = document.getElementById("status-msg");
  statusMsg.classList.remove("hidden", "status-success", "status-error");
  statusMsg.classList.add(isSuccess ? "status-success" : "status-error");
  statusMsg.textContent = message;
}

export function renderTable(rows, onDelete) {
  const tbody = document.getElementById("users-table-body");
  tbody.innerHTML = "";

  rows.forEach((row, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${escapeHtml(row.full_name)}</strong></td>
      <td>${escapeHtml(row.phone_number)}</td>
      <td>${escapeHtml(row.department || "-")}</td>
      <td>${row.added_by === "admin" ? "Admin" : "Self"}</td>
      <td><button class="btn-delete-row" data-id="${row.id}">Delete</button></td>
    `;
    tr.querySelector("button").addEventListener("click", () => onDelete(row.id));
    tbody.appendChild(tr);
  });
}

export function downloadCSV(rows) {
  let csv = "No,Full Name,Phone Number,Department,Added By,Registered At\n";
  rows.forEach((r, i) => {
    csv += `${i + 1},"${r.full_name}","${r.phone_number}","${r.department || ""}",${r.added_by},${r.created_at}\n`;
  });
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "WUCSF_Seminar_Registrations.csv";
  link.click();
}