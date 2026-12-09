


function openExtensionPopup() {
    // 80x90 px is usually too small for browsers; 300x400 px is standard for extensions
    const width = 500; 
    const height = 700;
    
    // Position the window in the top-right corner of the screen
    const left = window.screen.width - width;
    const top = 0; 
    
    // 'popup=1' removes toolbars, address bar, and status bars in modern browsers
    const features = `width=${width},height=${height},left=${left},top=${top},popup=1,resizable=no,scrollbars=yes`;
    
    window.open('cristian.html', 'extensionPopup', features);
}


