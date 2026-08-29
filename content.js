function injectPipOption() {
    // YouTube's custom menu container
    const menu = document.querySelector(".ytp-contextmenu .ytp-panel-menu");

    if (!menu) return;

    // Prevent duplicate buttons
    if (menu.querySelector(".ytp-pip-button")) return;

    // Create the menu item element (matching YouTube's style)
    const pipItem = document.createElement("div");
    pipItem.className = "ytp-menuitem ytp-pip-button";
    pipItem.setAttribute("role", "menuitem");
    pipItem.setAttribute("tabindex", "0");

    // Add the label
    pipItem.innerHTML = `
        <div class="ytp-menuitem-icon">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M80-520v-80h144L52-772l56-56 172 172v-144h80v280H80Zm80 360q-33 0-56.5-23.5T80-240v-200h80v200h320v80H160Zm640-280v-280H440v-80h360q33 0 56.5 23.5T880-720v280h-80ZM560-160v-200h320v200H560Z"/></svg>        </div>
        <div class="ytp-menuitem-label">Picture-in-Picture</div>
        <div class="ytp-menuitem-content"></div>
    `;

    // Click logic
    pipItem.addEventListener("click", () => {
        const video = document.querySelector("video");
        if (video) {
            video.requestPictureInPicture().catch(console.error);
        }
        // Close the menu after clicking
        const contextMenu = document.querySelector(".ytp-contextmenu");
        if (contextMenu) contextMenu.style.display = "none";
    });

    // YouTube's menu has a specific structure. 
    // Adding it to the top (prepend) makes it easy to find.
    menu.prepend(pipItem);
}

// Listen for the contextmenu event
// We use a small timeout because YouTube generates the menu items 
// dynamically after the right-click event fires.
document.addEventListener("contextmenu", () => {
    setTimeout(injectPipOption, 50);
}, true);