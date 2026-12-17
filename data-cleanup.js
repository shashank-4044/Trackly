(() => {
    const cleanupKey = "trackly.demo.data-purge.v2";
    const resumeDatabaseName = "trackly-resumes";

    window.tracklyDataCleanup = (async () => {
        try {
            if (localStorage.getItem(cleanupKey) === "complete") {
                return;
            }

            const keysToRemove = [];
            for (let index = 0; index < localStorage.length; index += 1) {
                const key = localStorage.key(index);
                if (key && (key.startsWith("trackly.") || key === "tracklyApplications")) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach((key) => localStorage.removeItem(key));

            if (globalThis.indexedDB) {
                await new Promise((resolve, reject) => {
                    const request = indexedDB.deleteDatabase(resumeDatabaseName);
                    request.onsuccess = () => resolve();
                    request.onerror = () => reject(request.error);
                    request.onblocked = () => reject(new Error("Close other Trackly tabs before clearing saved resumes."));
                });
            }

            localStorage.setItem(cleanupKey, "complete");
        } catch (error) {
            throw new Error("Could not clear previous Trackly browser data. Check browser storage, close other Trackly tabs, and try again.", { cause: error });
        }
    })();
})();
