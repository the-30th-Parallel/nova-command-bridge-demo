// Future-proof Xavi status manager
// When backend hooks are added, this logic will auto-update.

function setXaviStatus(mode) {
    const light = document.getElementById("xaviStatusLight");
    const text  = document.getElementById("xaviStatusText");

    light.classList.remove("status-online", "status-warning", "status-offline");

    switch(mode) {
        case "online":
            light.classList.add("status-online");
            text.textContent = "Xavi: Online";
            break;

        case "warning":
            light.classList.add("status-warning");
            text.textContent = "Xavi: Degraded";
            break;

        case "offline":
            light.classList.add("status-offline");
            text.textContent = "Xavi: Offline";
            break;
    }
}
