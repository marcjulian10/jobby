async function renderApplications() {
    const apps = await API.getApplications();
    state.applications = apps;

    contentArea.innerHTML = `
        <div class="table-actions" style="margin-bottom: 20px; display: flex; justify-content: flex-end; gap: 12px;">
            <button id="export-csv" class="btn btn-secondary">
                <i class="fas fa-file-csv"></i> Export CSV
            </button>
        </div>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Platform</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${apps.map(app => `
                        <tr>
                            <td>${app.date_applied}</td>
                            <td><strong>${app.company}</strong></td>
                            <td>${app.role_title}</td>
                            <td>${app.platform || '-'}</td>
                            <td><span class="status-badge status-${app.status.toLowerCase().replace(' ', '-')}">${app.status}</span></td>
                            <td style="display: flex; gap: 8px;">
                                <button class="btn btn-secondary edit-btn" data-id="${app.id}" style="padding: 6px 10px;">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-secondary delete-btn" data-id="${app.id}" style="padding: 6px 10px; color: var(--danger);">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                    ${apps.length === 0 ? '<tr><td colspan="6" style="text-align: center; padding: 40px;">No applications found. Click "New App" to get started!</td></tr>' : ''}
                </tbody>
            </table>
        </div>
    `;

    // Add Event Listeners for Edit and Delete
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const app = state.applications.find(a => a.id === id);
            openModal(app);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            if (confirm('Are you sure you want to delete this application?')) {
                const id = btn.dataset.id;
                await API.deleteApplication(id);
                await renderApplications();
            }
        });
    });

    document.getElementById('export-csv').addEventListener('click', exportToCSV);
}

function exportToCSV() {
    if (state.applications.length === 0) return alert('No data to export');

    const headers = ['Date', 'Company', 'Role', 'Platform', 'Link', 'Status', 'Notes'];
    const rows = state.applications.map(app => [
        app.date_applied,
        app.company,
        app.role_title,
        app.platform || '',
        app.job_link || '',
        app.status,
        (app.notes || '').replace(/,/g, ';') // Simple escape
    ]);

    let csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(",") + "\n"
        + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `jobby_applications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
