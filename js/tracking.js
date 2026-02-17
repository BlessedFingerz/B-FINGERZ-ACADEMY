// Interaction Tracking System
class InteractionTracker {
    constructor() {
        this.interactions = [];
        this.init();
    }

    init() {
        this.trackButtonClicks();
        this.trackFormSubmissions();
        this.trackNavigationClicks();
        this.loadInteractionsFromStorage();
    }

    // Track all button clicks
    trackButtonClicks() {
        document.addEventListener('click', (e) => {
            const button = e.target.closest('button, .join-button, .submit-btn');
            if (button) {
                const buttonText = button.textContent.trim();
                const timestamp = new Date().toLocaleString();
                const page = this.getCurrentPage();
                
                this.logInteraction({
                    type: 'button_click',
                    target: buttonText,
                    page: page,
                    timestamp: timestamp
                });
                
                this.showNotification(`Button Clicked: ${buttonText}`, 'success');
            }
        });
    }

    // Track form submissions
    trackFormSubmissions() {
        document.addEventListener('submit', (e) => {
            const form = e.target;
            const formName = form.id || 'Unnamed Form';
            const timestamp = new Date().toLocaleString();
            const page = this.getCurrentPage();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            this.logInteraction({
                type: 'form_submission',
                target: formName,
                page: page,
                timestamp: timestamp,
                data: data
            });
            
            this.showNotification(`Form Submitted: ${formName}`, 'info');
        });
    }

    // Track navigation clicks
    trackNavigationClicks() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.closest('nav')) {
                const linkText = link.textContent.trim();
                const href = link.getAttribute('href');
                const timestamp = new Date().toLocaleString();
                const page = this.getCurrentPage();
                
                this.logInteraction({
                    type: 'navigation_click',
                    target: linkText,
                    href: href,
                    page: page,
                    timestamp: timestamp
                });
                
                this.showNotification(`Navigating to: ${linkText}`, 'info');
            }
        });
    }

    // Log interaction
    logInteraction(interaction) {
        this.interactions.push(interaction);
        this.saveInteractionsToStorage();
        console.log('Interaction Logged:', interaction);
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 4 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 4000);
    }

    // Save interactions to localStorage
    saveInteractionsToStorage() {
        try {
            localStorage.setItem('bfa_interactions', JSON.stringify(this.interactions));
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }
    }

    // Load interactions from localStorage
    loadInteractionsFromStorage() {
        try {
            const stored = localStorage.getItem('bfa_interactions');
            if (stored) {
                this.interactions = JSON.parse(stored);
                console.log('Loaded interactions:', this.interactions);
            }
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
        }
    }

    // Get current page
    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('index')) return 'Home';
        if (path.includes('class')) return 'Classes';
        if (path.includes('about')) return 'About Us';
        if (path.includes('join')) return 'Join';
        return 'Unknown';
    }

    // Get all interactions
    getInteractions() {
        return this.interactions;
    }

    // Get interactions for specific page
    getInteractionsByPage(pageName) {
        return this.interactions.filter(i => i.page === pageName);
    }

    // Get interactions by type
    getInteractionsByType(type) {
        return this.interactions.filter(i => i.type === type);
    }

    // Clear interactions
    clearInteractions() {
        this.interactions = [];
        this.saveInteractionsToStorage();
        console.log('Interactions cleared');
    }

    // View interaction summary in console
    viewSummary() {
        console.log('===== INTERACTION SUMMARY =====');
        console.log(`Total Interactions: ${this.interactions.length}`);
        console.log(`Interactions:`, this.interactions);
        
        // Count by type
        const byType = {};
        this.interactions.forEach(i => {
            byType[i.type] = (byType[i.type] || 0) + 1;
        });
        console.log('By Type:', byType);
        
        // Count by page
        const byPage = {};
        this.interactions.forEach(i => {
            byPage[i.page] = (byPage[i.page] || 0) + 1;
        });
        console.log('By Page:', byPage);
    }
}

// Initialize tracker when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.tracker = new InteractionTracker();
    console.log('Interaction Tracker initialized. You can access it via window.tracker');
    console.log('Use tracker.viewSummary() to see all interactions');
});
