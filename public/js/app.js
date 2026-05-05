// Global State
const state = {
    currentView: 'dashboard',
    applications: []
};

// API Functions
const API = {
    async getApplications() {
        const response = await fetch('/api/applications');
        return await response.json();
    },
    async addApplication(data) {
        const response = await fetch('/api/applications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    },
    async updateApplication(id, data) {
        const response = await fetch(`/api/applications/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    },
    async deleteApplication(id) {
        const response = await fetch(`/api/applications/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    }
};

// UI Elements
const viewTitle = document.getElementById('view-title');
const contentArea = document.getElementById('content-area');
const navItems = document.querySelectorAll('.nav-item');
const addAppBtn = document.getElementById('add-app-btn');
const appModal = document.getElementById('app-modal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const appForm = document.getElementById('app-form');

// View Handlers
const views = {
    async dashboard() {
        viewTitle.textContent = 'Dashboard';
        await renderDashboard();
    },
    async applications() {
        viewTitle.textContent = 'Applications';
        await renderApplications();
    }
};

// Navigation
async function navigate(viewName) {
    state.currentView = viewName;
    
    // Update active nav item
    navItems.forEach(item => {
        if (item.dataset.view === viewName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Render view
    if (views[viewName]) {
        await views[viewName]();
    }
}

// Modal Handlers
function openModal(editData = null) {
    const modalTitle = document.getElementById('modal-title');
    const appIdInput = document.getElementById('app-id');
    
    if (editData) {
        modalTitle.textContent = 'Edit Application';
        appIdInput.value = editData.id;
        document.getElementById('company').value = editData.company;
        document.getElementById('role_title').value = editData.role_title;
        document.getElementById('date_applied').value = editData.date_applied;
        document.getElementById('status').value = editData.status;
        document.getElementById('platform').value = editData.platform || '';
        document.getElementById('job_link').value = editData.job_link || '';
        document.getElementById('notes').value = editData.notes || '';
    } else {
        modalTitle.textContent = 'Add Application';
        appForm.reset();
        appIdInput.value = '';
        document.getElementById('date_applied').value = new Date().toISOString().split('T')[0];
    }
    
    appModal.style.display = 'block';
}

function closeModal() {
    appModal.style.display = 'none';
}

// Event Listeners
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(item.dataset.view);
    });
});

addAppBtn.addEventListener('click', () => openModal());

closeModalBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
});

window.addEventListener('click', (e) => {
    if (e.target === appModal) closeModal();
});

appForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        company: document.getElementById('company').value,
        role_title: document.getElementById('role_title').value,
        date_applied: document.getElementById('date_applied').value,
        status: document.getElementById('status').value,
        platform: document.getElementById('platform').value,
        job_link: document.getElementById('job_link').value,
        notes: document.getElementById('notes').value
    };
    
    const appId = document.getElementById('app-id').value;
    
    if (appId) {
        await API.updateApplication(appId, formData);
    } else {
        await API.addApplication(formData);
    }
    
    closeModal();
    await navigate(state.currentView);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    navigate('dashboard');
});
