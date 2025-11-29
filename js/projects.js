/**
 * DevOps Mastery - Projects Page JavaScript
 * Handles project filtering and interactions
 */

// ========================================
// Project Filtering
// ========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryFilter = document.getElementById('categoryFilter');
const projectCards = document.querySelectorAll('.project-card');

let currentLevel = 'all';
let currentCategory = 'all';

// Level filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentLevel = this.dataset.filter;
        filterProjects();
    });
});

// Category filter dropdown
if (categoryFilter) {
    categoryFilter.addEventListener('change', function() {
        currentCategory = this.value;
        filterProjects();
    });
}

function filterProjects() {
    projectCards.forEach(card => {
        const cardLevel = card.dataset.level;
        const cardCategory = card.dataset.category;

        const matchesLevel = currentLevel === 'all' || cardLevel === currentLevel;
        const matchesCategory = currentCategory === 'all' || cardCategory === currentCategory;

        if (matchesLevel && matchesCategory) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });

    // Show message if no projects match
    const visibleProjects = document.querySelectorAll('.project-card[style*="display: block"], .project-card:not([style*="display: none"])');
    showNoResultsMessage(visibleProjects.length === 0);
}

function showNoResultsMessage(show) {
    let noResults = document.querySelector('.no-results-message');

    if (show) {
        if (!noResults) {
            noResults = document.createElement('div');
            noResults.className = 'no-results-message';
            noResults.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
                    <p style="font-size: 1.5rem; margin-bottom: 0.5rem;">&#128269;</p>
                    <p>No projects match your filters.</p>
                    <button class="btn btn-outline btn-sm" onclick="resetFilters()">Reset Filters</button>
                </div>
            `;
            document.querySelector('.projects-grid').appendChild(noResults);
        }
    } else {
        if (noResults) noResults.remove();
    }
}

function resetFilters() {
    currentLevel = 'all';
    currentCategory = 'all';

    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === 'all');
    });

    if (categoryFilter) {
        categoryFilter.value = 'all';
    }

    filterProjects();
}

// ========================================
// Project Card Interactions
// ========================================
projectCards.forEach(card => {
    card.addEventListener('click', function(e) {
        // Don't trigger if clicking a button
        if (e.target.closest('button') || e.target.closest('a')) return;

        const isPremium = card.querySelector('.project-status.premium');
        const title = card.querySelector('.project-title').textContent;

        if (isPremium) {
            showProjectPreview(title, true);
        } else {
            showProjectPreview(title, false);
        }
    });
});

function showProjectPreview(title, isPremium) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <h2>${title}</h2>
            ${isPremium ? `
                <div class="premium-notice">
                    <span class="premium-icon">&#128274;</span>
                    <p>This is a premium project. Upgrade to access the full tutorial, starter code, and solution.</p>
                    <a href="pricing.html" class="btn btn-primary">Upgrade to Pro</a>
                </div>
            ` : `
                <p>Click the button below to start this project.</p>
                <button class="btn btn-primary">Start Project</button>
            `}
        </div>
    `;

    // Add styles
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

    // Add to page
    document.body.appendChild(modal);

    // Close handlers
    closeBtn.addEventListener('click', () => modal.remove());
    overlay.addEventListener('click', () => modal.remove());
    document.addEventListener('keydown', function closeOnEsc(e) {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', closeOnEsc);
        }
    });
}

// ========================================
// Search Functionality
// ========================================
function searchProjects(query) {
    const searchTerm = query.toLowerCase().trim();

    projectCards.forEach(card => {
        const title = card.querySelector('.project-title').textContent.toLowerCase();
        const description = card.querySelector('.project-description').textContent.toLowerCase();
        const tags = Array.from(card.querySelectorAll('.tech-tag')).map(t => t.textContent.toLowerCase()).join(' ');

        const matches = title.includes(searchTerm) ||
            description.includes(searchTerm) ||
            tags.includes(searchTerm);

        card.style.display = matches ? 'block' : 'none';
    });
}

// ========================================
// Sort Functionality
// ========================================
function sortProjects(criteria) {
    const grid = document.querySelector('.projects-grid');
    const cards = Array.from(projectCards);

    const levelOrder = { beginner: 1, intermediate: 2, advanced: 3 };

    cards.sort((a, b) => {
        if (criteria === 'level') {
            return levelOrder[a.dataset.level] - levelOrder[b.dataset.level];
        } else if (criteria === 'level-desc') {
            return levelOrder[b.dataset.level] - levelOrder[a.dataset.level];
        }
        return 0;
    });

    cards.forEach(card => grid.appendChild(card));
}

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Show all projects initially
    filterProjects();
});
