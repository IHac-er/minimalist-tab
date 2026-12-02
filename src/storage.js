const DB_NAME = "MinimalistTab";
const DB_VERSION = 1;
const STORE_NAME = "settings";
const WALLPAPER_KEY = "wallpaper";

function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = () => {
            const db = request.result;
            db.createObjectStore(STORE_NAME);
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function executeTransaction(mode, operation) {
    const db = await openDatabase();

    try {
        return await new Promise((resolve, reject) => {
            const transaction = db.transaction(STORE_NAME, mode);
            const store = transaction.objectStore(STORE_NAME);
            const request = operation(store);

            transaction.oncomplete = () => resolve(request.result);
            transaction.onabort = () => reject(
                transaction.error ?? new Error("Transaction aborted")
            );
        });
    } finally {
        db.close();
    }
}

export async function getWallpaper() {
    const wallpaper = await executeTransaction(
        "readonly",
        store => store.get(WALLPAPER_KEY)
    );

    return wallpaper ?? null;
}

export async function wallpaperExists() {
    const count = await executeTransaction(
        "readonly",
        store => store.count(WALLPAPER_KEY)
    );

    return count > 0;
}

export async function saveWallpaper(image) {
    await executeTransaction(
        "readwrite",
        store => store.put(image, WALLPAPER_KEY)
    );
}

export async function removeWallpaper() {
    await executeTransaction(
        "readwrite",
        store => store.delete(WALLPAPER_KEY)
    );
}