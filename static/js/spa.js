// Single Page Application Router
// Prevents page reloads and keeps music playing

const routes = {
    '/': 'home',
    '/library': 'library',
    '/playlists': 'playlists',
    '/mood-generator': 'mood-generator',
    '/guitar-tuner': 'guitar-tuner',
    '/virtual-piano': 'virtual-piano'
};

let isLoading = false;

// Show/hide loading indicator
function showLoading() {
    const loader = document.getElementById('pageLoading');
    if (loader) loader.classList.add('active');
}

function hideLoading() {
    const loader = document.getElementById('pageLoading');
    if (loader) loader.classList.remove('active');
}

// Load page content without reloading
async function loadPage(path) {
    if (isLoading) return;
    
    try {
        isLoading = true;
        showLoading();
        
        console.log('🔄 Loading page:', path);
        
        // Update active nav link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.classList.remove('active');
            const linkPath = link.getAttribute('href');
            if (linkPath === path) {
                link.classList.add('active');
            }
        });
        
        // Fetch the page content
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const html = await response.text();
        
        // Parse the HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        // Extract main content
        const newContent = doc.querySelector('.main-content');
        if (newContent) {
            const mainContent = document.querySelector('.main-content');
            
            // Fade out
            mainContent.style.opacity = '0';
            
            setTimeout(() => {
                mainContent.innerHTML = newContent.innerHTML;
                
                // Fade in
                mainContent.style.opacity = '1';
                
                // Execute any scripts in the new content
                const scripts = newContent.querySelectorAll('script');
                scripts.forEach(script => {
                    try {
                        if (script.src) {
                            // External script
                            const newScript = document.createElement('script');
                            newScript.src = script.src;
                            document.body.appendChild(newScript);
                            setTimeout(() => newScript.remove(), 100);
                        } else {
                            // Inline script - execute in global scope
                            window.eval(script.textContent);
                        }
                    } catch (e) {
                        console.error('Error executing script:', e);
                    }
                });
                
                // Scroll to top
                mainContent.scrollTop = 0;
                
                hideLoading();
                isLoading = false;
                
                console.log('✅ Page loaded successfully:', path);
            }, 150);
            
            // Update page title
            const newTitle = doc.querySelector('title');
            if (newTitle) {
                document.title = newTitle.textContent;
            }
            
            // Update URL without reload
            window.history.pushState({path: path}, '', path);
            
        } else {
            throw new Error('Main content not found in response');
        }
    } catch (error) {
        console.error('❌ Error loading page:', error);
        hideLoading();
        isLoading = false;
        
        // Fallback to normal navigation
        window.location.href = path;
    }
}

// Handle navigation clicks
function setupSPANavigation() {
    // Intercept all navigation links
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-spa-link]');
        
        if (link) {
            e.preventDefault();
            const path = link.getAttribute('href');
            
            // Don't reload if already on this page
            if (path !== window.location.pathname) {
                loadPage(path);
            }
        }
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
        const path = window.location.pathname;
        if (routes[path] !== undefined) {
            loadPage(path);
        }
    });
    
    // Set initial state
    window.history.replaceState({path: window.location.pathname}, '', window.location.pathname);
    
    // Set initial active link
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-menu a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
    
    console.log('✅ SPA Navigation enabled - Music will play continuously!');
    console.log('🎵 Navigate between pages without interrupting playback');
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupSPANavigation);
} else {
    setupSPANavigation();
}
