import { firebaseConfig } from "./firebase-config.js";
import { prepareGuide } from "./guide.js";

const form = document.querySelector("#guide-form");
const submit = document.querySelector("#submit");
const formStatus = document.querySelector("#form-status");
const feedStatus = document.querySelector("#feed-status");
const guides = document.querySelector("#guides");

function showGuides(snapshot) {
  guides.replaceChildren();
  feedStatus.textContent = snapshot.empty ? "No guides yet. Be the first to share one!" : "";

  for (const documentSnapshot of snapshot.docs) {
    const guide = documentSnapshot.data();
    const article = document.createElement("article");
    const title = document.createElement("h3");
    const meta = document.createElement("p");
    const body = document.createElement("p");
    article.className = "guide";
    meta.className = "guide-meta";
    body.className = "guide-body";
    title.textContent = guide.title;
    const date = guide.createdAt?.toDate().toLocaleDateString();
    meta.textContent = `By ${guide.author}${date ? ` · ${date}` : ""}`;
    body.textContent = guide.body;
    article.append(title, meta, body);
    guides.append(article);
  }
}

async function start() {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
    formStatus.textContent = "Cloud storage is not configured. See the setup instructions in the README.";
    feedStatus.textContent = "Connect a Firebase project to see community guides.";
    return;
  }

  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js");
    const { getFirestore, collection, addDoc, serverTimestamp, onSnapshot, query, orderBy, limit } =
      await import("https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js");
    const database = getFirestore(initializeApp(firebaseConfig));
    const guideCollection = collection(database, "guides");

    onSnapshot(query(guideCollection, orderBy("createdAt", "desc"), limit(50)), showGuides, () => {
      feedStatus.textContent = "Could not load guides. Check your connection and Firebase setup.";
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      let guide;
      try {
        guide = prepareGuide(Object.fromEntries(new FormData(form)));
      } catch (error) {
        formStatus.textContent = error.message;
        return;
      }

      submit.disabled = true;
      formStatus.textContent = "Posting your guide…";
      try {
        await addDoc(guideCollection, { ...guide, createdAt: serverTimestamp() });
        form.reset();
        formStatus.textContent = "Your guide was posted!";
      } catch {
        formStatus.textContent = "Could not post your guide. Check your connection and try again.";
      } finally {
        submit.disabled = false;
      }
    });
    submit.disabled = false;
    formStatus.textContent = "Your guide will be shared publicly.";
  } catch {
    formStatus.textContent = "Could not connect to cloud storage. Check your Firebase setup and reload.";
    feedStatus.textContent = "Could not load guides.";
  }
}

start();
