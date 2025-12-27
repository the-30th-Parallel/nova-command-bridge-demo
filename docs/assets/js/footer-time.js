function updateFooterTime() {
    const el = document.getElementById("footer-datetime");
    if (!el) return;

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    };

    el.textContent = now.toLocaleString(undefined, options);
}

updateFooterTime();
setInterval(updateFooterTime, 60000);
