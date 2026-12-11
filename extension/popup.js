// Handle all link clicks to open in new tab
document.addEventListener('DOMContentLoaded', () => {
    // Get all links in the popup
    const links = document.querySelectorAll('a[data-path]');

    links.forEach(link => {
        link.href = PDFGRID_URL + link.dataset.path;
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const url = link.href;

            // Open in new tab
            chrome.tabs.create({ url: url });

            // Close popup
            window.close();
        });
    });
});
