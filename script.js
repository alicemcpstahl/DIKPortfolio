(() => {
    const viewer = document.createElement("div");
    viewer.className = "image-viewer";
    viewer.setAttribute("role", "dialog");
    viewer.setAttribute("aria-modal", "true");
    viewer.setAttribute("aria-label", "Image preview");
    viewer.hidden = true;

    const closeButton = document.createElement("button");
    closeButton.className = "image-viewer__close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close image preview");
    closeButton.textContent = "\u00d7";

    const fullImage = document.createElement("img");
    fullImage.className = "image-viewer__image";

    viewer.append(closeButton, fullImage);
    document.body.append(viewer);

    let activeImage = null;
    let previousOverflow = "";

    function closeViewer() {
        if (viewer.hidden) return;

        viewer.hidden = true;
        document.body.style.overflow = previousOverflow;
        if (activeImage) activeImage.focus();
        activeImage = null;
    }

    function openViewer(image) {
        activeImage = image;
        fullImage.src = image.currentSrc || image.src;
        fullImage.alt = image.alt;
        viewer.hidden = false;
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    document.querySelectorAll("img").forEach((image) => {
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", image.alt || "Open image in full view");
        image.addEventListener("click", () => openViewer(image));
        image.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openViewer(image);
            }
        });
    });

    closeButton.addEventListener("click", closeViewer);
    viewer.addEventListener("click", (event) => {
        if (event.target === viewer) closeViewer();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeViewer();
    });
})();
