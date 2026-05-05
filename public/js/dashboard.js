async function renderDashboard() {
    const apps = await API.getApplications();
    state.applications = apps;

    const stats = {
        total: apps.length,
        applied: apps.filter(a => a.status === 'Applied').length,
        interviewing: apps.filter(a => a.status === 'Interviewing').length,
        offers: apps.filter(a => a.status === 'Offer').length,
        rejections: apps.filter(a => a.status === 'Rejected').length
    };

    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon" style="background: #e0e7ff; color: #4f46e5;">
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="stat-info">
                    <h3>Total Applications</h3>
                    <p>${stats.total}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #fef3c7; color: #d97706;">
                    <i class="fas fa-paper-plane"></i>
                </div>
                <div class="stat-info">
                    <h3>Applied</h3>
                    <p>${stats.applied}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #dcfce7; color: #059669;">
                    <i class="fas fa-comments"></i>
                </div>
                <div class="stat-info">
                    <h3>Interviews</h3>
                    <p>${stats.interviewing}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background: #ecfdf5; color: #059669;">
                    <i class="fas fa-trophy"></i>
                </div>
                <div class="stat-info">
                    <h3>Offers</h3>
                    <p>${stats.offers}</p>
                </div>
            </div>
        </div>

        <div class="recent-section">
            <h2 style="margin-bottom: 20px; font-size: 1.25rem;">Recent Applications</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Role</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${apps.slice(0, 5).map(app => `
                            <tr>
                                <td><strong>${app.company}</strong></td>
                                <td>${app.role_title}</td>
                                <td>${app.date_applied}</td>
                                <td><span class="status-badge status-${app.status.toLowerCase().replace(' ', '-')}">${app.status}</span></td>
                            </tr>
                        `).join('')}
                        ${apps.length === 0 ? '<tr><td colspan="4" style="text-align: center; padding: 40px;">No applications found. Click "New App" to get started!</td></tr>' : ''}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}
