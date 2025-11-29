/**
 * DevOps Mastery - Assignments Page JavaScript
 * Handles assignment module interactions
 */

// ========================================
// Module Toggle
// ========================================
function toggleModule(header) {
    const module = header.closest('.assignment-module');
    const assignments = module.querySelector('.module-assignments');
    const chevron = header.querySelector('.module-chevron');

    if (assignments.classList.contains('collapsed')) {
        assignments.classList.remove('collapsed');
        assignments.style.display = 'block';
        header.classList.add('expanded');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
    } else {
        assignments.classList.add('collapsed');
        assignments.style.display = 'none';
        header.classList.remove('expanded');
        if (chevron) chevron.style.transform = 'rotate(0)';
    }
}

// ========================================
// Assignment Start Handler
// ========================================
document.querySelectorAll('.assignment-item .btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const item = this.closest('.assignment-item');
        const title = item.querySelector('.assignment-title').textContent;

        // Show start assignment modal
        showAssignmentModal(title, item);
    });
});

function showAssignmentModal(title, item) {
    const modal = document.createElement('div');
    modal.className = 'assignment-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <h2>Start Assignment</h2>
            <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">${title}</h3>
            <p style="margin-bottom: 1.5rem;">Ready to begin this assignment? You'll have access to:</p>
            <ul style="text-align: left; margin-bottom: 1.5rem; color: var(--text-secondary);">
                <li style="margin-bottom: 0.5rem;">&#10003; Step-by-step instructions</li>
                <li style="margin-bottom: 0.5rem;">&#10003; Practice environment</li>
                <li style="margin-bottom: 0.5rem;">&#10003; Hints when you're stuck</li>
                <li style="margin-bottom: 0.5rem;">&#10003; Solution walkthrough</li>
            </ul>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="btn btn-secondary cancel-btn">Cancel</button>
                <button class="btn btn-primary confirm-btn">Begin Assignment</button>
            </div>
        </div>
    `;

    // Style modal
    styleModal(modal);

    document.body.appendChild(modal);

    // Event handlers
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());
    modal.querySelector('.cancel-btn').addEventListener('click', () => modal.remove());
    modal.querySelector('.confirm-btn').addEventListener('click', () => {
        // Update status badge
        const statusBadge = item.querySelector('.status-badge');
        if (statusBadge) {
            statusBadge.className = 'status-badge in-progress';
            statusBadge.textContent = 'In Progress';
        }

        // Update button
        const btn = item.querySelector('.btn-primary');
        if (btn) {
            btn.textContent = 'Continue';
        }

        modal.remove();
        showNotification('Assignment started! Good luck!', 'success');
    });
}

// ========================================
// Locked Assignment Handler
// ========================================
document.querySelectorAll('.assignment-item').forEach(item => {
    item.addEventListener('click', function() {
        const lockMsg = this.querySelector('.lock-msg');
        if (lockMsg) {
            // Shake animation
            this.style.animation = 'shake 0.5s ease';
            setTimeout(() => this.style.animation = '', 500);

            showNotification(lockMsg.textContent, 'info');
        }
    });
});

// ========================================
// Progress Calculation
// ========================================
function calculateModuleProgress(module) {
    const items = module.querySelectorAll('.assignment-item');
    const completed = module.querySelectorAll('.status-badge.completed').length;
    return {
        total: items.length,
        completed: completed,
        percentage: Math.round((completed / items.length) * 100)
    };
}

function updateModuleProgress(module) {
    const progress = calculateModuleProgress(module);
    const progressText = module.querySelector('.module-progress');
    if (progressText) {
        progressText.textContent = `${progress.completed} of ${progress.total} completed`;
    }
}

// ========================================
// Mark Assignment Complete
// ========================================
function completeAssignment(item) {
    const statusBadge = item.querySelector('.status-badge');
    if (statusBadge) {
        statusBadge.className = 'status-badge completed';
        statusBadge.textContent = '✓ Completed';
    }

    // Update module progress
    const module = item.closest('.assignment-module');
    updateModuleProgress(module);

    // Update overall stats
    updateOverallStats();
}

function updateOverallStats() {
    const allCompleted = document.querySelectorAll('.status-badge.completed').length;
    const allInProgress = document.querySelectorAll('.status-badge.in-progress').length;

    const completedStat = document.querySelector('.stat-card:nth-child(2) .stat-number');
    const inProgressStat = document.querySelector('.stat-card:nth-child(3) .stat-number');

    if (completedStat) completedStat.textContent = allCompleted;
    if (inProgressStat) inProgressStat.textContent = allInProgress;

    // Calculate points
    const points = allCompleted * 15; // Average points per assignment
    const pointsStat = document.querySelector('.stat-card:nth-child(4) .stat-number');
    if (pointsStat) pointsStat.textContent = points;
}

// ========================================
// Filter by Difficulty
// ========================================
function filterByDifficulty(difficulty) {
    document.querySelectorAll('.assignment-item').forEach(item => {
        const itemDifficulty = item.querySelector('.difficulty')?.classList[1];

        if (difficulty === 'all' || itemDifficulty === difficulty) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// ========================================
// Search Assignments
// ========================================
function searchAssignments(query) {
    const searchTerm = query.toLowerCase().trim();

    document.querySelectorAll('.assignment-item').forEach(item => {
        const title = item.querySelector('.assignment-title').textContent.toLowerCase();
        const desc = item.querySelector('.assignment-desc').textContent.toLowerCase();

        const matches = title.includes(searchTerm) || desc.includes(searchTerm);
        item.style.display = matches ? 'flex' : 'none';
    });
}

// ========================================
// Utility: Style Modal
// ========================================
function styleModal(modal) {
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    const overlay = modal.querySelector('.modal-overlay');
    overlay.style.cssText = `
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
    `;

    const content = modal.querySelector('.modal-content');
    content.style.cssText = `
        position: relative;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-xl);
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        text-align: center;
        animation: fadeIn 0.3s ease;
    `;

    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        color: var(--text-muted);
        font-size: 1.5rem;
        cursor: pointer;
    `;
}

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Expand first module by default
    const firstModule = document.querySelector('.assignment-module');
    if (firstModule) {
        const assignments = firstModule.querySelector('.module-assignments');
        if (assignments) {
            assignments.classList.remove('collapsed');
            assignments.style.display = 'block';
        }
    }

    // Update overall stats
    updateOverallStats();
});

// Add shake animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);
