document.addEventListener("DOMContentLoaded", () => {
    const drawer = document.getElementById("xavi-drawer");
    const toggle = document.getElementById("drawer-toggle");
    if(drawer && toggle){
        toggle.addEventListener("click",()=> drawer.classList.toggle("open"));
    }
});
