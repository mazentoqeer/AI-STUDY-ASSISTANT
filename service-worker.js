// =====================================
// AI Study Assistant
// service-worker.js
// =====================================

const CACHE_NAME = "ai-study-assistant-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json"
];


// Install Service Worker
self.addEventListener("install", (event) => {

    console.log("📚 Service Worker Installed");

    event.waitUntil(

        caches.open(CACHE_NAME)
        .then((cache) => {

            return cache.addAll(FILES_TO_CACHE);

        })

    );

});


// Activate Service Worker
self.addEventListener("activate", (event) => {

    console.log("🚀 Service Worker Activated");

    event.waitUntil(

        caches.keys()
        .then((cacheNames) => {

            return Promise.all(

                cacheNames.map((cache) => {

                    if (cache !== CACHE_NAME) {

                        return caches.delete(cache);

                    }

                })

            );

        })

    );

});


// Fetch Files From Cache
self.addEventListener("fetch", (event) => {

    event.respondWith(

        caches.match(event.request)

        .then((response) => {

            // Return cached file if available
            if (response) {

                return response;

            }


            // Otherwise load from internet
            return fetch(event.request);

        })

    );

});