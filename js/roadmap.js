/**
 * DevOps Mastery - Roadmap Page JavaScript
 * Handles interactive roadmap functionality
 */

// ========================================
// Module Progress Tracking
// ========================================
const moduleData = {
    completed: [1, 2],
    current: 3,
    total: 20
};

function updateProgress() {
    const completedCount = moduleData.completed.length;
    const percentage = Math.round((completedCount / moduleData.total) * 100);

    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    const progressPercentage = document.getElementById('overallProgress');
    const completedModules = document.getElementById('completedModules');
    const currentModule = document.getElementById('currentModule');
    const remainingModules = document.getElementById('remainingModules');

    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
    if (progressPercentage) {
        progressPercentage.textContent = `${percentage}% Complete`;
    }
    if (completedModules) {
        completedModules.textContent = completedCount;
    }
    if (currentModule) {
        currentModule.textContent = moduleData.current;
    }
    if (remainingModules) {
        remainingModules.textContent = moduleData.total - completedCount - 1;
    }
}

// ========================================
// Module Card Interactions
// ========================================
document.querySelectorAll('.module-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
        const moduleCard = this.closest('.module-card');
        const moduleNum = parseInt(moduleCard.dataset.module);

        if (moduleCard.classList.contains('locked')) {
            showModuleLockedMessage(moduleNum);
            return;
        }

        // Toggle details panel
        let details = moduleCard.querySelector('.module-details');
        if (!details) {
            details = createModuleDetails(moduleNum);
            moduleCard.querySelector('.module-content').appendChild(details);
        }

        details.classList.toggle('active');
        this.textContent = details.classList.contains('active') ? 'Hide Details' : 'View Details';
    });
});

function createModuleDetails(moduleNum) {
    const details = document.createElement('div');
    details.className = 'module-details';

    // Sample content - in real app, this would come from API
    const detailsData = getModuleDetailsData(moduleNum);

    details.innerHTML = `
        <div class="detail-section">
            <h4 class="detail-title">What You'll Learn</h4>
            <ul class="detail-list">
                ${detailsData.learnings.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        <div class="detail-section">
            <h4 class="detail-title">Prerequisites</h4>
            <ul class="detail-list">
                ${detailsData.prerequisites.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        <div class="detail-section">
            <h4 class="detail-title">Resources</h4>
            <ul class="detail-list">
                ${detailsData.resources.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
    `;

    return details;
}

function getModuleDetailsData(moduleNum) {
    // Sample data - in real app, this would be fetched from server
    const allModules = {
        1: {
            learnings: [
                'Navigate the Linux file system with confidence',
                'Manage files and directories using CLI',
                'Understand and modify file permissions',
                'Work with processes and system services'
            ],
            prerequisites: ['Basic computer knowledge', 'Access to a Linux terminal'],
            resources: ['Linux Command Cheat Sheet', 'Practice VM Environment', 'Interactive Exercises']
        },
        2: {
            learnings: [
                'Understand TCP/IP networking model',
                'Configure DNS and troubleshoot resolution',
                'Set up and manage firewall rules',
                'Debug network connectivity issues'
            ],
            prerequisites: ['Linux Fundamentals (Module 1)'],
            resources: ['Networking Diagrams', 'Lab Environment', 'Wireshark Tutorial']
        },
        3: {
            learnings: [
                'Write effective Bash scripts',
                'Use variables, loops, and conditionals',
                'Create reusable functions',
                'Automate repetitive tasks'
            ],
            prerequisites: ['Linux Fundamentals (Module 1)', 'Networking Basics (Module 2)'],
            resources: ['Script Templates', 'Best Practices Guide', 'Real-world Examples']
        }
    };

    return allModules[moduleNum] || {
        learnings: ['Content coming soon'],
        prerequisites: ['Complete previous modules'],
        resources: ['Materials will be available upon unlock']
    };
}

function showModuleLockedMessage(moduleNum) {
    // Find what needs to be completed
    let message = 'Complete the previous modules to unlock this content.';

    if (moduleNum > 4 && moduleNum <= 7) {
        message = 'Complete Phase 1: Fundamentals to unlock this module.';
    } else if (moduleNum > 7 && moduleNum <= 11) {
        message = 'Complete Phase 2: Containerization to unlock this module.';
    } else if (moduleNum > 11) {
        message = 'Complete earlier phases to unlock this advanced content.';
    }

    showNotification(message, 'info');
}

// ========================================
// Timeline Animation
// ========================================
function animateTimeline() {
    const timelineProgress = document.querySelector('.timeline-progress');
    const timelineNodes = document.querySelectorAll('.timeline-node');

    if (timelineProgress) {
        const completedPercentage = (moduleData.completed.length / moduleData.total) * 100;
        timelineProgress.style.height = `${completedPercentage}%`;
    }

    // Animate nodes
    timelineNodes.forEach((node, index) => {
        setTimeout(() => {
            node.style.transform = 'translateX(-50%) scale(1)';
            node.style.opacity = '1';
        }, index * 200);
    });
}

// ========================================
// Module Card Click Handler
// ========================================
document.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Don't trigger if clicking on button
        if (e.target.closest('.module-actions')) return;

        const moduleNum = parseInt(this.dataset.module);

        if (this.classList.contains('locked')) {
            // Shake animation for locked modules
            this.classList.add('shake');
            setTimeout(() => this.classList.remove('shake'), 500);
        }
    });
});

// Add shake animation style
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    .module-card.shake {
        animation: shake 0.5s ease-in-out;
    }
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// ========================================
// Phase Toggle
// ========================================
document.querySelectorAll('.phase-header').forEach(header => {
    header.style.cursor = 'pointer';
    header.addEventListener('click', function() {
        const phase = this.closest('.roadmap-phase');
        const modules = phase.querySelector('.phase-modules');

        if (modules) {
            modules.style.display = modules.style.display === 'none' ? 'flex' : 'none';

            // Rotate arrow or update indicator
            const chevron = this.querySelector('.phase-chevron');
            if (chevron) {
                chevron.style.transform = modules.style.display === 'none' ? 'rotate(-90deg)' : 'rotate(0)';
            }
        }
    });
});

// ========================================
// Keyboard Navigation
// ========================================
document.addEventListener('keydown', function(e) {
    const activeModule = document.querySelector('.module-card:focus');
    if (!activeModule) return;

    const allModules = Array.from(document.querySelectorAll('.module-card'));
    const currentIndex = allModules.indexOf(activeModule);

    if (e.key === 'ArrowDown' && currentIndex < allModules.length - 1) {
        e.preventDefault();
        allModules[currentIndex + 1].focus();
    } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        e.preventDefault();
        allModules[currentIndex - 1].focus();
    } else if (e.key === 'Enter') {
        const btn = activeModule.querySelector('.module-toggle');
        if (btn) btn.click();
    }
});

// Make module cards focusable
document.querySelectorAll('.module-card').forEach(card => {
    card.setAttribute('tabindex', '0');
});

// ========================================
// Local Storage for Progress
// ========================================
function saveProgress() {
    localStorage.setItem('devopsProgress', JSON.stringify(moduleData));
}

function loadProgress() {
    const saved = localStorage.getItem('devopsProgress');
    if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(moduleData, parsed);
    }
}

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    updateProgress();
    animateTimeline();
});
