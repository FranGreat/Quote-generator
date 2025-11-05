
const views = {
    home: document.getElementById('home-view'),
    favorites: document.getElementById('favorites-view'),
    settings: document.getElementById('settings-view'),
};

const tabs = document.querySelectorAll('.tab');

function updateActiveTab(currentRoute) {
    tabs.forEach(tab => {
        if (tab.dataset.tab === currentRoute) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

function showView(viewName) {
    Object.values(views).forEach(view => view.style.display = 'none');
    if (views[viewName]) {
        views[viewName].style.display = 'block';
    }
}

function handleRouteChange() {
    const hash = window.location.hash || '#/';
    let route = 'home'; // Default route

    if (hash === '#/favorites') {
        route = 'favorites';
    } else if (hash === '#/settings') {
        route = 'settings';
    }

    showView(route);
    updateActiveTab(route);

    // Dispatch a custom event to notify other parts of the app
    document.dispatchEvent(new CustomEvent('routeChanged', { detail: { route } }));
}

export function initRouter() {
    window.addEventListener('hashchange', handleRouteChange);
    // Initial route handling
    handleRouteChange();
}
