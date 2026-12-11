// PDFGrid Chrome Extension - Background Service Worker

importScripts('config.js');

// Create context menu when extension is installed
chrome.runtime.onInstalled.addListener(() => {
    // Create main context menu item
    chrome.contextMenus.create({
        id: 'pdfgrid-open',
        title: 'Open with PDFGrid',
        contexts: ['link', 'page']
    });

    // Create submenu for specific tools
    chrome.contextMenus.create({
        id: 'pdfgrid-merge',
        parentId: 'pdfgrid-open',
        title: 'Merge PDFs',
        contexts: ['link', 'page']
    });

    chrome.contextMenus.create({
        id: 'pdfgrid-compress',
        parentId: 'pdfgrid-open',
        title: 'Compress PDF',
        contexts: ['link', 'page']
    });

    chrome.contextMenus.create({
        id: 'pdfgrid-convert',
        parentId: 'pdfgrid-open',
        title: 'Convert to PDF',
        contexts: ['link', 'page']
    });

    chrome.contextMenus.create({
        id: 'pdfgrid-all-tools',
        parentId: 'pdfgrid-open',
        title: 'All Tools →',
        contexts: ['link', 'page']
    });

    console.log('PDFGrid context menus created');
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
    let url = PDFGRID_URL;

    switch (info.menuItemId) {
        case 'pdfgrid-merge':
            url = `${PDFGRID_URL}/tools/merge-pdf`;
            break;
        case 'pdfgrid-compress':
            url = `${PDFGRID_URL}/tools/compress-pdf`;
            break;
        case 'pdfgrid-convert':
            url = `${PDFGRID_URL}/tools/jpg-to-pdf`;
            break;
        case 'pdfgrid-all-tools':
        case 'pdfgrid-open':
            url = PDFGRID_URL;
            break;
        default:
            url = PDFGRID_URL;
    }

    // Open PDFGrid in a new tab
    chrome.tabs.create({ url: url });
});

// Log when service worker starts
console.log('PDFGrid background service worker started');
