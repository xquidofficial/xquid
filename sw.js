importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyArhVLWpojRqeTpbFLP8KXHcYGmZMmNNqg",
  authDomain: "xquid-store.firebaseapp.com",
  projectId: "xquid-store",
  storageBucket: "xquid-store.firebasestorage.app",
  messagingSenderId: "705097634083",
  appId: "1:705097634083:web:907bc0001d3ef864eefc96"
});

const messaging = firebase.messaging();

// ব্রাউজার বন্ধ থাকলেও ব্যাকগ্রাউন্ডে মেসেজ এলে নোটিফিকেশন দেখাবে
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "🔔 XQUID নতুন অর্ডার";
  const options = {
    body: payload.notification?.body || "ওয়েবসাইটে নতুন অর্ডার এসেছে।",
    icon: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
    badge: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
    vibrate: [200, 100, 200],
    data: { url: "https://xquidofficial.github.io/xquid/?admin=1" }
  };
  self.registration.showNotification(title, options);
});

// নোটিফিকেশনে ট্যাপ করলে সরাসরি অ্যাডমিন প্যানেল ওপেন হবে
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "https://xquidofficial.github.io/xquid/?admin=1";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes("xquidofficial.github.io/xquid") && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
