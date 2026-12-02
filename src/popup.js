import {
    getWallpaper,
    saveWallpaper,
    removeWallpaper
} from "./storage.js";

const status = document.getElementById("status");
const wallpaperInput = document.getElementById("wallpaper-input");
const chooseButton = document.getElementById("choose-wallpaper");
const removeButton = document.getElementById("remove-wallpaper");

const SUPPORTED_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/avif"
]);

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 9_000_000;

let hasWallpaper = false;
let originatingTabId = null;

function updateStatus() {
    status.textContent = hasWallpaper
        ? "Wallpaper selected"
        : "No wallpaper selected";

    removeButton.disabled = !hasWallpaper;
}

function setBusy(busy) {
    chooseButton.disabled = busy;
    removeButton.disabled = busy || !hasWallpaper;
}


async function getActiveNewTab() {
    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (tab?.id == null) return null;

        const view = chrome.extension.getViews({
            type: "tab",
            tabId: tab.id
        }).find(view =>
            view.location.href === chrome.runtime.getURL("index.html")
        );

        return view ? { id: tab.id, view } : null;
    } catch {
        return null;
    }
}

async function refreshActiveNewTab() {
    if (originatingTabId === null) return;

    try {
        const tab = await getActiveNewTab();

        if (tab && tab.id === originatingTabId) {
            tab.view.location.reload();
        }
    } catch {
        // Wallpaper changes apply on the next new tab.
    }
}

async function initialize() {
    setBusy(true);

    try {
        originatingTabId = (await getActiveNewTab())?.id ?? null;

        hasWallpaper = Boolean(await getWallpaper());
        updateStatus();
    } catch {
        status.textContent = "Failed to load wallpaper status.";
    } finally {
        setBusy(false);
    }
}

chooseButton.addEventListener("click", () => {
    wallpaperInput.click();
});

wallpaperInput.addEventListener("change", async () => {
    const file = wallpaperInput.files[0];
    wallpaperInput.value = "";

    if (!file) return;

    if (!SUPPORTED_TYPES.has(file.type)) {
        status.textContent = "Unsupported image format.";
        return;
    }

    if (file.size > MAX_FILE_SIZE) {
        status.textContent = "Wallpaper must be 10 MB or smaller.";
        return;
    }

    setBusy(true);

    try {
        status.textContent = "Validating wallpaper...";

        const bitmap = await createImageBitmap(file);
        const pixels = bitmap.width * bitmap.height;
        bitmap.close();

        if (pixels > MAX_IMAGE_PIXELS) {
            status.textContent = "Wallpaper must not exceed 9 megapixels.";
            return;
        }

        status.textContent = "Saving wallpaper...";

        await saveWallpaper(file);

        hasWallpaper = true;
        updateStatus();
        await refreshActiveNewTab();
    } catch {
        status.textContent = "Failed to save wallpaper.";
    } finally {
        setBusy(false);
    }
});

removeButton.addEventListener("click", async () => {
    setBusy(true);

    try {
        status.textContent = "Removing wallpaper...";

        await removeWallpaper();

        hasWallpaper = false;
        updateStatus();
        await refreshActiveNewTab();
    } catch {
        status.textContent = "Failed to remove wallpaper.";
    } finally {
        setBusy(false);
    }
});

initialize();