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
    const features = projectDialog.querySelector("#project-preview-features");
    const actionLink = projectDialog.querySelector("#project-preview-action");
    const actionLogo = projectDialog.querySelector("#project-preview-action-logo");
    const actionLabel = projectDialog.querySelector("#project-preview-action-label");
    const actionNote = projectDialog.querySelector("#project-preview-action-note");
    const closeButton = projectDialog.querySelector(".project-dialog-close");

    if (!(title instanceof HTMLElement)
        || !(description instanceof HTMLElement)
        || !(image instanceof HTMLImageElement)
        || !(technologies instanceof HTMLElement)
        || !(features instanceof HTMLUListElement)
        || !(actionLink instanceof HTMLAnchorElement)
        || !(actionLogo instanceof HTMLImageElement)
        || !(actionLabel instanceof HTMLElement)
        || !(actionNote instanceof HTMLElement)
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
        image.classList.toggle("project-dialog-image--contain", card.dataset.imageFit === "contain");
        image.onerror = () => {
            image.hidden = true;
        };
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

        const projectFeatures = (card.dataset.features || "").split("|").filter(Boolean);
        features.hidden = projectFeatures.length === 0;
        features.replaceChildren(
            ...projectFeatures.map((feature) => {
                const item = document.createElement("li");
                item.textContent = feature;
                return item;
            }),
        );

        const isBazaarAction = card.dataset.actionType === "bazaar";
        const actionUrl = card.dataset.actionUrl || card.dataset.github || "";
        actionLink.classList.toggle("project-action-link--bazaar", isBazaarAction);
        actionLogo.hidden = !isBazaarAction;
        actionLogo.removeAttribute("src");
        actionLabel.textContent = card.dataset.actionLabel
            || (isBazaarAction ? "Download from Cafe Bazaar" : "View on GitHub");
        actionNote.hidden = !isBazaarAction || Boolean(actionUrl);
        actionNote.textContent = card.dataset.actionNote || "Download link coming soon";

        if (isBazaarAction && card.dataset.actionLogo) {
            actionLogo.src = card.dataset.actionLogo;
        }

        if (actionUrl) {
            actionLink.href = actionUrl;
            actionLink.target = "_blank";
            actionLink.rel = "noopener noreferrer";
            actionLink.removeAttribute("aria-disabled");
            actionLink.removeAttribute("tabindex");
        } else {
            actionLink.removeAttribute("href");
            actionLink.removeAttribute("target");
            actionLink.removeAttribute("rel");
            actionLink.setAttribute("aria-disabled", "true");
            actionLink.setAttribute("tabindex", "-1");
        }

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
