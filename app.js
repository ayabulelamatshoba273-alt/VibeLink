const posts = [
  {
    id: 1,
    author: "Maya Chen",
    handle: "@mayamakes",
    initials: "MC",
    avatar: "avatar-pink",
    time: "12m",
    text: "The best digital products feel less like tools and more like places you want to spend time.",
    linkTitle: "Designing for digital calm",
    linkHost: "notion.site",
    preview: "⌁",
    previewClass: "sunset",
    likes: 284,
    comments: 42,
    liked: false,
    bookmarked: false
  },
  {
    id: 2,
    author: "Theo Brooks",
    handle: "@theob",
    initials: "TB",
    avatar: "avatar-orange",
    time: "38m",
    text: "A weekend in the mountains, completely offline. Sometimes the fastest way forward is to step away.",
    linkTitle: "The quiet reset",
    linkHost: "fieldnotes.com",
    preview: "△",
    previewClass: "forest",
    likes: 193,
    comments: 18,
    liked: false,
    bookmarked: true
  },
  {
    id: 3,
    author: "Nora Lee",
    handle: "@noralee",
    initials: "NL",
    avatar: "avatar-blue",
    time: "1h",
    text: "Collected 12 independent publications changing how cities are imagined. Which one should I feature next?",
    linkTitle: "A field guide to better cities",
    linkHost: "publicworks.design",
    preview: "◫",
    previewClass: "city",
    likes: 421,
    comments: 67,
    liked: true,
    bookmarked: false
  }
];

const trending = [
  ["Trending in Design", "#DesignSystems", "8.2K posts"],
  ["Technology", "AI for creators", "5.6K posts"],
  ["Culture", "Sunday reset", "3.1K posts"],
  ["Travel", "Slow weekends", "2.4K posts"]
];

const suggestions = [
  ["Lena Ortiz", "@lenao", "LO", "avatar-pink"],
  ["Sam Rivera", "@samcreates", "SR", "avatar-blue"],
  ["Kai Williams", "@kaiw", "KW", "avatar-orange"]
];

const postList = document.querySelector("#postList");
const postText = document.querySelector("#postText");
const publishPost = document.querySelector("#publishPost");
const dialog = document.querySelector("#postDialog");
const dialogPostText = document.querySelector("#dialogPostText");
const dialogPublish = document.querySelector("#dialogPublish");
const characterCount = document.querySelector("#characterCount");
const toast = document.querySelector("#toast");

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function renderPosts(items = posts) {
  postList.innerHTML = items.map(post => `
    <article class="post" data-id="${post.id}">
      <div class="avatar ${post.avatar}">${post.initials}</div>
      <div class="post-content">
        <div class="post-header">
          <strong>${escapeHtml(post.author)}</strong>
          <span class="verified">◆</span>
          <span class="post-meta">${escapeHtml(post.handle)} · ${post.time}</span>
        </div>
        <div class="post-body">
          <p>${escapeHtml(post.text)}</p>
          ${post.linkTitle ? `
            <a class="post-link" href="#" onclick="event.preventDefault(); return false;">
              <div class="post-link-preview ${post.previewClass || ""}">${post.preview || "↗"}</div>
              <div class="post-link-copy">
                <strong>${escapeHtml(post.linkTitle)}</strong>
                <span>${escapeHtml(post.linkHost || "vibelink.app")}</span>
              </div>
            </a>` : ""}
        </div>
        <div class="post-actions">
          <button class="post-action ${post.liked ? "liked" : ""}" data-action="like" aria-label="Like post">
            <span>${post.liked ? "♥" : "♡"}</span><span>${post.likes}</span>
          </button>
          <button class="post-action" data-action="comment" aria-label="Comment on post">
            <span>◯</span><span>${post.comments}</span>
          </button>
          <button class="post-action ${post.bookmarked ? "bookmarked" : ""}" data-action="bookmark" aria-label="Bookmark post">
            <span>${post.bookmarked ? "★" : "☆"}</span>
          </button>
          <button class="post-action" data-action="share" aria-label="Share post"><span>↗</span></button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderRightPanel() {
  document.querySelector("#trendingList").innerHTML = trending.map(([category, title, count]) => `
    <button class="trending-item" style="width:100%;text-align:left;border:0;background:transparent;color:inherit">
      <span>${category}</span><strong>${title}</strong><span>${count}</span>
    </button>
  `).join("");

  document.querySelector("#suggestedList").innerHTML = suggestions.map(([name, handle, initials, avatar]) => `
    <div class="suggested-item">
      <div class="avatar ${avatar}">${initials}</div>
      <div><strong>${name}</strong><span>${handle}</span></div>
      <button class="follow-button" data-follow="${handle}">Follow</button>
    </div>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

postText.addEventListener("input", () => {
  publishPost.disabled = !postText.value.trim();
});

publishPost.addEventListener("click", () => {
  const text = postText.value.trim();
  if (!text) return;
  posts.unshift({
    id: Date.now(),
    author: "Alex Morgan",
    handle: "@alexmorgan",
    initials: "AM",
    avatar: "avatar-photo",
    time: "now",
    text,
    likes: 0,
    comments: 0,
    liked: false,
    bookmarked: false
  });
  postText.value = "";
  publishPost.disabled = true;
  renderPosts();
  showToast("Your post is live");
});

document.querySelector("#createPostButton").addEventListener("click", () => dialog.showModal());

dialogPostText.addEventListener("input", () => {
  const length = dialogPostText.value.length;
  characterCount.textContent = `${length} / 280`;
  dialogPublish.disabled = !dialogPostText.value.trim();
});

dialogPublish.addEventListener("click", () => {
  postText.value = dialogPostText.value;
  publishPost.click();
  dialogPostText.value = "";
  characterCount.textContent = "0 / 280";
  dialogPublish.disabled = true;
});

postList.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const article = button.closest(".post");
  const post = posts.find(item => item.id === Number(article.dataset.id));
  if (!post) return;

  if (button.dataset.action === "like") {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  } else if (button.dataset.action === "bookmark") {
    post.bookmarked = !post.bookmarked;
    showToast(post.bookmarked ? "Saved to bookmarks" : "Removed from bookmarks");
  } else if (button.dataset.action === "comment") {
    showToast("Comments opened");
  } else if (button.dataset.action === "share") {
    navigator.clipboard?.writeText(location.href);
    showToast("Link copied");
  }
  if (button.dataset.action !== "comment" && button.dataset.action !== "share") renderPosts();
});

document.querySelector("#suggestedList").addEventListener("click", event => {
  const button = event.target.closest("[data-follow]");
  if (!button) return;
  button.classList.toggle("following");
  button.textContent = button.classList.contains("following") ? "Following" : "Follow";
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const title = button.textContent.replace(/^\s*[^\w]*\s*/, "").trim();
    document.querySelector("#viewTitle").textContent = title;
  });
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderPosts(button.dataset.filter === "following" ? posts.filter((_, index) => index < 2) : posts);
  });
});

document.querySelector("#searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  renderPosts(posts.filter(post =>
    post.text.toLowerCase().includes(query) ||
    post.author.toLowerCase().includes(query) ||
    post.handle.toLowerCase().includes(query)
  ));
});

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#searchInput").focus();
  }
});

renderRightPanel();
renderPosts();
