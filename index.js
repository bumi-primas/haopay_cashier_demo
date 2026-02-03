// Hide loading screen when Flutter app renders first frame
window.addEventListener('flutter-first-frame', function () {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('loaded');
        setTimeout(function () {
            loadingScreen.remove();
        }, 400);
    }
});
