document.addEventListener("DOMContentLoaded", () => {
    const projectGrid = document.querySelector(".project-grid");
    const projectDialog = document.querySelector("#project-preview");

    if (!projectGrid) {
        return;
    }

    if (!(projectDialog instanceof HTMLDialogElement)) {
        throw new Error("Project preview dialog is missing.");
    }

    const title = projectDialog.querySelector("#project-preview-title");
    const description = projectDialog.querySelector("#project-preview-description");
    const image = projectDialog.querySelector("#project-preview-image");
    const technologies = projectDialog.querySelector("#project-preview-technologies");
    const githubLink = projectDialog.querySelector("#project-preview-github");
    const closeButton = projectDialog.querySelector(".project-dialog-close");

    if (!(title instanceof HTMLElement)
        || !(description instanceof HTMLElement)
        || !(image instanceof HTMLImageElement)
        || !(technologies instanceof HTMLElement)
        || !(githubLink instanceof HTMLAnchorElement)
        || !(closeButton instanceof HTMLButtonElement)) {
        throw new Error("Project preview dialog is missing required elements.");
    }

    projectGrid.querySelectorAll(".project-cover img").forEach((projectImage) => {
        projectImage.addEventListener("error", () => {
            projectImage.hidden = true;
        });
    });

    projectGrid.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const card = event.target.closest(".project-card");
        if (!(card instanceof HTMLButtonElement)) {
            return;
        }

        title.textContent = card.dataset.title || "";
        description.textContent = card.dataset.description || "";
        image.hidden = false;
        image.alt = `${title.textContent} project preview`;
        image.src = card.dataset.image || "";
        image.onerror = () => {
            image.hidden = true;
        };
        githubLink.href = card.dataset.github || "";
        technologies.replaceChildren(
            ...(card.dataset.technologies || "")
                .split("|")
                .filter(Boolean)
                .map((technology) => {
                    const tag = document.createElement("span");
                    tag.textContent = technology;
                    return tag;
                }),
        );

        projectDialog.showModal();
    });

    closeButton.addEventListener("click", () => {
        projectDialog.close();
    });

    projectDialog.addEventListener("click", (event) => {
        if (event.target === projectDialog) {
            projectDialog.close();
        }
    });
});
