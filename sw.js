"use strict";

/* ============================================
   Service Worker(オフライン対応の裏方さん)
   一度ひらいたアプリを丸ごと覚えておいて、
   電波が悪い時でも開けるようにします。

   ※アプリのファイルを更新した時は、
     下の「v1」を「v2」「v3」…と変えると
     みんなのスマホに新しい版が届きます。
   ============================================ */

const CACHE_NAME = "kyou-no-hitotsu-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];

// インストール時:アプリのファイルを保存しておく
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// 更新時:古い保存データを片づける
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ページを開く時:まず保存ぶんを使い、なければネットから取る
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // フォントなど、取れたものは次回のために保存しておく
        if (response && (response.ok || response.type === "opaque")) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
