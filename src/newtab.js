import { getWallpaper } from "./storage.js";

async function loadWallpaper() {
    try {
        const wallpaper = await getWallpaper();

        if (wallpaper) {
            const url = URL.createObjectURL(wallpaper);
            document.documentElement.style.backgroundImage = `url("${url}")`;
        }
    } catch (error) {
        console.error("Failed to load wallpaper:", error);
    }
}

loadWallpaper();