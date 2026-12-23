const DATA_KEY = "thaihung_portfolio_data_v3";
localStorage.removeItem("thaihung_portfolio_data_v2");
const PASS_KEY = "thaihung_admin_password_v1";
const SESSION_KEY = "thaihung_admin_session_v1";
const THEME_KEY = "thaihung_theme_v1";

const DEFAULT_DATA = {
  profile: {
    badge: "● Sinh viên năm 2 · Cao đẳng Kỹ thuật Cao Thắng",
    titlePrefix: "Nguyễn Thái Hưng",
    titleHighlight: "Hướng tới Data Analyst",
    lead: "Sinh viên Công nghệ thông tin yêu thích phân tích dữ liệu, lập trình C++ / Python và xây dựng các ứng dụng web sạch sẽ, thực tế.",
    about:
      "Tôi là Nguyễn Thái Hưng, sinh viên năm 2 ngành Công nghệ thông tin tại Trường Cao đẳng Kỹ thuật Cao Thắng (TP. Hồ Chí Minh). Tôi đang tập trung xây dựng nền tảng vững chắc về SQL, Python, C++ và trực quan hóa dữ liệu để hướng tới vị trí Data Analyst.",
    github: "https://github.com/bibibizz5496",
  },
  skills: [
    {
      name: "HTML",
      level: 5,
      desc: "Cơ bản — xây dựng cấu trúc trang web, thẻ ngữ nghĩa, biểu mẫu và liên kết.",
    },
    {
      name: "C++",
      level: 8,
      desc: "Cơ bản — cú pháp nền tảng, cấu trúc điều khiển, hàm, mảng và tư duy thuật toán.",
    },
    {
      name: "Python",
      level: 5,
      desc: "Cơ bản — cú pháp nền tảng, xử lý dữ liệu đơn giản và viết script tự động hóa nhỏ.",
    },
  ],
  projects: [
    {
      title: "Web Quản lý Bán hàng — Tiem Vat Ba Gio",
      category: "Web App",
      year: "2025",
      desc: "Website quản lý bán hàng cho tiệm vặt: hỗ trợ quản lý danh mục sản phẩm, theo dõi đơn hàng và tính tiền cơ bản.",
      tags: "HTML, CSS, JavaScript",
      link: "https://github.com/0306251131-svg/tiem-vat-ky-bac",
    },
    {
      title: "Ứng dụng Quản lý Sinh viên (Console)",
      category: "Mini Project",
      year: "2026",
      desc: "Chương trình C++ nền tảng hỗ trợ các thao tác CRUD cơ bản (thêm, sửa, xóa, tìm kiếm và hiển thị danh sách sinh viên).",
      tags: "C++, Console, Algorithm",
      link: "https://github.com/bibibizz5496/Quan-Ly-Sinh-Vien",
    },
  ],
  blog: [],
};

// ===== Helpers =====
function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) },
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_DATA.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_DATA.projects,
      blog: Array.isArray(parsed.blog) ? parsed.blog : DEFAULT_DATA.blog,
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData() {
  localStorage.setItem(DATA_KEY, JSON.stringify(state));
}

function getPassword() {
  return localStorage.getItem(PASS_KEY) || "admin123";
}

function isAdmin() {
  return localStorage.getItem(SESSION_KEY) === "true";
}

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

let state = loadData();
let activeTab = "profile";
let logoClickCount = 0;
let logoClickTimer = null;

// ===== DOM =====
const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const secretLogo = document.getElementById("secretLogo");
const adminBar = document.getElementById("adminBar");
const openDrawerBtn = document.getElementById("openDrawerBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginModal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const loginPassword = document.getElementById("loginPassword");
const loginError = document.getElementById("loginError");
const closeLoginBtn = document.getElementById("closeLoginBtn");
const adminDrawer = document.getElementById("adminDrawer");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const drawerBody = document.getElementById("drawerBody");
const tabButtons = document.querySelectorAll(".tab-btn");
const blogSearch = document.getElementById("blogSearch");

// ===== Theme =====
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "light") {
  html.classList.add("light");
  themeToggle.textContent = "🌙 Dark";
}

themeToggle.addEventListener("click", () => {
  const isLight = html.classList.toggle("light");
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "🌙 Dark" : "☀️ Light";
});

// ===== Render Public Page =====
function renderAll() {
  // Profile
  document.getElementById("heroBadge").textContent = state.profile.badge;
  const cleanPrefix = (state.profile.titlePrefix || "").replace(/\s*[—-]\s*$/, "").trim();
  document.getElementById("heroTitle").innerHTML =
    `${esc(cleanPrefix)}<span class="gradient-text hero-role">${esc(state.profile.titleHighlight)}</span>`;
  document.getElementById("heroLead").textContent = state.profile.lead;
  document.getElementById("aboutText").textContent = state.profile.about;
  document.getElementById("heroGithub").href = state.profile.github || "#";

  // Skills
  const skillsContainer = document.getElementById("skillsContainer");
  if (state.skills.length === 0) {
    skillsContainer.innerHTML = `<div class="empty-state">Chưa có kỹ năng nào được cập nhật.</div>`;
  } else {
    skillsContainer.innerHTML = state.skills
      .map(
        (s) => `
        <div class="skill-card">
          <div class="skill-top">
            <span>${esc(s.name)}</span>
            <span class="mono cyan">${esc(s.level)}%</span>
          </div>
          <div class="progress">
            <div class="progress-bar" style="width:${Math.min(100, Math.max(0, Number(s.level) || 0))}%"></div>
          </div>
          ${s.desc ? `<p class="muted">${esc(s.desc)}</p>` : ""}
        </div>`
      )
      .join("");
  }

  // Projects
  const projectsContainer = document.getElementById("projectsContainer");
  if (state.projects.length === 0) {
    projectsContainer.innerHTML = `<div class="empty-state">Chưa có dự án nào được đăng tải.</div>`;
  } else {
    projectsContainer.innerHTML = state.projects
      .map((p) => {
        const tags = (p.tags || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
          .map((t) => `<span>${esc(t)}</span>`)
          .join("");
        return `
        <article class="card">
          <div class="card-meta">
            <span class="pill">${esc(p.category || "Project")}</span>
            <span class="mono muted">${esc(p.year || "")}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p class="muted">${esc(p.desc)}</p>
          ${tags ? `<div class="tags">${tags}</div>` : ""}
          ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noreferrer" class="card-link">Xem chi tiết / GitHub →</a>` : ""}
        </article>`;
      })
      .join("");
  }

  // Blog
  renderBlog();

  // Admin UI
  adminBar.classList.toggle("hidden", !isAdmin());
}

function renderBlog() {
  const blogContainer = document.getElementById("blogContainer");
  const q = (blogSearch.value || "").trim().toLowerCase();
  const filtered = state.blog.filter(
    (b) =>
      !q ||
      (b.title || "").toLowerCase().includes(q) ||
      (b.summary || "").toLowerCase().includes(q) ||
      (b.tag || "").toLowerCase().includes(q)
  );

  if (state.blog.length === 0) {
    blogContainer.innerHTML = `<div class="empty-state">Chưa có bài viết nào được đăng tải.</div>`;
    return;
  }

  if (filtered.length === 0) {
    blogContainer.innerHTML = `<div class="empty-state">Không tìm thấy bài viết phù hợp với "${esc(q)}".</div>`;
    return;
  }

  blogContainer.innerHTML = filtered
    .map(
      (b) => `
      <article class="blog-item">
        <span class="mono muted">${esc(b.date || "")}</span>
        <div>
          <h3>${esc(b.title)}</h3>
          <p class="muted">${esc(b.summary)}</p>
        </div>
        <span class="pill">${esc(b.tag || "Note")}</span>
      </article>`
    )
    .join("");
}

blogSearch.addEventListener("input", renderBlog);

// ===== Secret Admin Triggers =====
function openLoginModal() {
  if (isAdmin()) {
    openDrawer();
    return;
  }
  loginError.classList.add("hidden");
  loginPassword.value = "";
  loginModal.classList.remove("hidden");
  setTimeout(() => loginPassword.focus(), 50);
}

function closeLoginModal() {
  loginModal.classList.add("hidden");
}

function openDrawer() {
  if (!isAdmin()) return openLoginModal();
  adminDrawer.classList.remove("hidden");
  renderDrawerTab();
}

function closeDrawer() {
  adminDrawer.classList.add("hidden");
}

// 1. Ctrl + Shift + A
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    openLoginModal();
  }
});

// 2. Bấm 5 lần liên tiếp vào logo
secretLogo.addEventListener("click", (e) => {
  logoClickCount++;
  clearTimeout(logoClickTimer);
  logoClickTimer = setTimeout(() => (logoClickCount = 0), 1500);
  if (logoClickCount >= 5) {
    e.preventDefault();
    logoClickCount = 0;
    openLoginModal();
  }
});

// 3. Thêm #admin vào cuối URL
function checkHashAdmin() {
  if (window.location.hash === "#admin") {
    openLoginModal();
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}
window.addEventListener("hashchange", checkHashAdmin);

// Login / Logout events
closeLoginBtn.addEventListener("click", closeLoginModal);
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (loginPassword.value === getPassword()) {
    localStorage.setItem(SESSION_KEY, "true");
    closeLoginModal();
    renderAll();
    openDrawer();
  } else {
    loginError.classList.remove("hidden");
  }
});

openDrawerBtn.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  closeDrawer();
  renderAll();
});

// Tabs
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTab = btn.dataset.tab;
    tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderDrawerTab();
  });
});

// ===== Admin Studio Drawer Content =====
function renderDrawerTab() {
  if (activeTab === "skills") {
    drawerBody.innerHTML = `
      <form id="skillForm" class="form-group">
        <input type="hidden" name="editIndex" value="-1" />
        <div class="form-group">
          <label>Tên kỹ năng</label>
          <input name="name" class="input" placeholder="Ví dụ: Python & Pandas" required />
        </div>
        <div class="form-group">
          <label>Mức độ (0 - 100)</label>
          <input name="level" type="number" min="0" max="100" class="input" value="80" required />
        </div>
        <div class="form-group">
          <label>Mô tả ngắn</label>
          <input name="desc" class="input" placeholder="Làm sạch dữ liệu, trực quan hóa..." />
        </div>
        <button id="skillSubmitBtn" type="submit" class="btn btn-primary">+ Thêm kỹ năng</button>
        <button id="skillCancelBtn" type="button" class="btn btn-ghost hidden">Hủy sửa</button>
      </form>
      <div class="form-group">
        <label>Danh sách kỹ năng (${state.skills.length})</label>
        ${
          state.skills.length === 0
            ? `<p class="muted">Chưa có kỹ năng nào.</p>`
            : state.skills
                .map(
                  (s, i) => `
            <div class="admin-list-item">
              <span><strong>${esc(s.name)}</strong> (${esc(s.level)}%)</span>
              <div style="display:flex;gap:6px;">
                <button class="btn-sm btn-ghost" data-edit-skill="${i}">Sửa</button>
                <button class="btn-sm btn-danger" data-del-skill="${i}">Xóa</button>
              </div>
            </div>`
                )
                .join("")
        }
      </div>
    `;

    const form = document.getElementById("skillForm");
    const submitBtn = document.getElementById("skillSubmitBtn");
    const cancelBtn = document.getElementById("skillCancelBtn");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const editIndex = Number(fd.get("editIndex"));
      const item = {
        name: fd.get("name").trim(),
        level: Number(fd.get("level")) || 0,
        desc: fd.get("desc").trim(),
      };
      if (editIndex >= 0) {
        state.skills[editIndex] = item; // Cập nhật kỹ năng cũ
      } else {
        state.skills.push(item); // Thêm mới
      }
      saveData();
      renderAll();
      renderDrawerTab();
    });

    cancelBtn.addEventListener("click", () => {
      form.reset();
      form.editIndex.value = "-1";
      submitBtn.textContent = "+ Thêm kỹ năng";
      cancelBtn.classList.add("hidden");
    });

    drawerBody.querySelectorAll("[data-edit-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.editSkill);
        const s = state.skills[i];
        form.editIndex.value = i;
        form.name.value = s.name || "";
        form.level.value = s.level ?? 0;
        form.desc.value = s.desc || "";
        submitBtn.textContent = "Lưu thay đổi";
        cancelBtn.classList.remove("hidden");
        form.level.focus();
      });
    });

    drawerBody.querySelectorAll("[data-del-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skills.splice(Number(btn.dataset.delSkill), 1);
        saveData();
        renderAll();
        renderDrawerTab();
      });
    });
    return;
  }

  if (activeTab === "projects") {
    drawerBody.innerHTML = `
      <form id="projectForm" class="form-group">
        <input type="hidden" name="editIndex" value="-1" />
        <div class="form-group">
          <label>Tên dự án</label>
          <input name="title" class="input" placeholder="Tên dự án..." required />
        </div>
        <div class="form-group">
          <label>Loại / Nhãn</label>
          <input name="category" class="input" placeholder="Case Study / Data Analysis" value="Project" />
        </div>
        <div class="form-group">
          <label>Năm</label>
          <input name="year" class="input" value="2026" />
        </div>
        <div class="form-group">
          <label>Mô tả ngắn</label>
          <textarea name="desc" class="textarea" required></textarea>
        </div>
        <div class="form-group">
          <label>Công nghệ (cách nhau dấu phẩy)</label>
          <input name="tags" class="input" placeholder="Python, SQL, Power BI" />
        </div>
        <div class="form-group">
          <label>Link GitHub / Demo</label>
          <input name="link" class="input" placeholder="https://github.com/..." />
        </div>
        <button id="projSubmitBtn" type="submit" class="btn btn-primary">+ Thêm dự án</button>
        <button id="projCancelBtn" type="button" class="btn btn-ghost hidden">Hủy sửa</button>
      </form>
      <div class="form-group">
        <label>Danh sách dự án (${state.projects.length})</label>
        ${
          state.projects.length === 0
            ? `<p class="muted">Chưa có dự án nào.</p>`
            : state.projects
                .map(
                  (p, i) => `
            <div class="admin-list-item">
              <span><strong>${esc(p.title)}</strong></span>
              <div style="display:flex;gap:6px;">
                <button class="btn-sm btn-ghost" data-edit-proj="${i}">Sửa</button>
                <button class="btn-sm btn-danger" data-del-proj="${i}">Xóa</button>
              </div>
            </div>`
                )
                .join("")
        }
      </div>
    `;

    const form = document.getElementById("projectForm");
    const submitBtn = document.getElementById("projSubmitBtn");
    const cancelBtn = document.getElementById("projCancelBtn");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const editIndex = Number(fd.get("editIndex"));
      const item = {
        title: fd.get("title").trim(),
        category: fd.get("category").trim(),
        year: fd.get("year").trim(),
        desc: fd.get("desc").trim(),
        tags: fd.get("tags").trim(),
        link: fd.get("link").trim(),
      };
      if (editIndex >= 0) {
        state.projects[editIndex] = item; // Cập nhật dự án cũ
      } else {
        state.projects.unshift(item); // Thêm mới
      }
      saveData();
      renderAll();
      renderDrawerTab();
    });

    cancelBtn.addEventListener("click", () => {
      form.reset();
      form.editIndex.value = "-1";
      submitBtn.textContent = "+ Thêm dự án";
      cancelBtn.classList.add("hidden");
    });

    drawerBody.querySelectorAll("[data-edit-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.editProj);
        const p = state.projects[i];
        form.editIndex.value = i;
        form.title.value = p.title || "";
        form.category.value = p.category || "Project";
        form.year.value = p.year || "";
        form.desc.value = p.desc || "";
        form.tags.value = p.tags || "";
        form.link.value = p.link || "";
        submitBtn.textContent = "Lưu thay đổi";
        cancelBtn.classList.remove("hidden");
        form.title.focus();
      });
    });

    drawerBody.querySelectorAll("[data-del-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projects.splice(Number(btn.dataset.delProj), 1);
        saveData();
        renderAll();
        renderDrawerTab();
      });
    });
    return;
  }

  if (activeTab === "skills") {
    drawerBody.innerHTML = `
      <form id="skillForm" class="form-group">
        <div class="form-group">
          <label>Tên kỹ năng</label>
          <input name="name" class="input" placeholder="Ví dụ: Python & Pandas" required />
        </div>
        <div class="form-group">
          <label>Mức độ (0 - 100)</label>
          <input name="level" type="number" min="0" max="100" class="input" value="80" required />
        </div>
        <div class="form-group">
          <label>Mô tả ngắn</label>
          <input name="desc" class="input" placeholder="Làm sạch dữ liệu, trực quan hóa..." />
        </div>
        <button type="submit" class="btn btn-primary">+ Thêm kỹ năng</button>
      </form>
      <div class="form-group">
        <label>Danh sách kỹ năng (${state.skills.length})</label>
        ${
          state.skills.length === 0
            ? `<p class="muted">Chưa có kỹ năng nào.</p>`
            : state.skills
                .map(
                  (s, i) => `
            <div class="admin-list-item">
              <span><strong>${esc(s.name)}</strong> (${esc(s.level)}%)</span>
              <button class="btn-sm btn-danger" data-del-skill="${i}">Xóa</button>
            </div>`
                )
                .join("")
        }
      </div>
    `;
    document.getElementById("skillForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.skills.push({
        name: fd.get("name").trim(),
        level: Number(fd.get("level")) || 0,
        desc: fd.get("desc").trim(),
      });
      saveData();
      renderAll();
      renderDrawerTab();
    });
    drawerBody.querySelectorAll("[data-del-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.skills.splice(Number(btn.dataset.delSkill), 1);
        saveData();
        renderAll();
        renderDrawerTab();
      });
    });
    return;
  }

  if (activeTab === "projects") {
    drawerBody.innerHTML = `
      <form id="projectForm" class="form-group">
        <div class="form-group">
          <label>Tên dự án</label>
          <input name="title" class="input" placeholder="Tên dự án..." required />
        </div>
        <div class="form-group">
          <label>Loại / Nhãn</label>
          <input name="category" class="input" placeholder="Case Study / Data Analysis" value="Project" />
        </div>
        <div class="form-group">
          <label>Năm</label>
          <input name="year" class="input" value="2026" />
        </div>
        <div class="form-group">
          <label>Mô tả ngắn</label>
          <textarea name="desc" class="textarea" required></textarea>
        </div>
        <div class="form-group">
          <label>Công nghệ (cách nhau dấu phẩy)</label>
          <input name="tags" class="input" placeholder="Python, SQL, Power BI" />
        </div>
        <div class="form-group">
          <label>Link GitHub / Demo</label>
          <input name="link" class="input" placeholder="https://github.com/..." />
        </div>
        <button type="submit" class="btn btn-primary">+ Thêm dự án</button>
      </form>
      <div class="form-group">
        <label>Danh sách dự án (${state.projects.length})</label>
        ${
          state.projects.length === 0
            ? `<p class="muted">Chưa có dự án nào.</p>`
            : state.projects
                .map(
                  (p, i) => `
            <div class="admin-list-item">
              <span><strong>${esc(p.title)}</strong></span>
              <button class="btn-sm btn-danger" data-del-proj="${i}">Xóa</button>
            </div>`
                )
                .join("")
        }
      </div>
    `;
    document.getElementById("projectForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.projects.unshift({
        title: fd.get("title").trim(),
        category: fd.get("category").trim(),
        year: fd.get("year").trim(),
        desc: fd.get("desc").trim(),
        tags: fd.get("tags").trim(),
        link: fd.get("link").trim(),
      });
      saveData();
      renderAll();
      renderDrawerTab();
    });
    drawerBody.querySelectorAll("[data-del-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projects.splice(Number(btn.dataset.delProj), 1);
        saveData();
        renderAll();
        renderDrawerTab();
      });
    });
    return;
  }

  if (activeTab === "blog") {
    drawerBody.innerHTML = `
      <form id="blogForm" class="form-group">
        <div class="form-group">
          <label>Tiêu đề bài viết</label>
          <input name="title" class="input" placeholder="Tiêu đề..." required />
        </div>
        <div class="form-group">
          <label>Tóm tắt</label>
          <textarea name="summary" class="textarea" required></textarea>
        </div>
        <div class="form-group">
          <label>Chủ đề (Tag)</label>
          <input name="tag" class="input" placeholder="SQL / Python / Learning" value="Note" />
        </div>
        <div class="form-group">
          <label>Ngày (YYYY-MM)</label>
          <input name="date" class="input" value="2026-12" />
        </div>
        <button type="submit" class="btn btn-primary">+ Đăng bài viết</button>
      </form>
      <div class="form-group">
        <label>Danh sách bài viết (${state.blog.length})</label>
        ${
          state.blog.length === 0
            ? `<p class="muted">Chưa có bài viết nào.</p>`
            : state.blog
                .map(
                  (b, i) => `
            <div class="admin-list-item">
              <span><strong>${esc(b.title)}</strong></span>
              <button class="btn-sm btn-danger" data-del-blog="${i}">Xóa</button>
            </div>`
                )
                .join("")
        }
      </div>
    `;
    document.getElementById("blogForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.blog.unshift({
        title: fd.get("title").trim(),
        summary: fd.get("summary").trim(),
        tag: fd.get("tag").trim(),
        date: fd.get("date").trim(),
      });
      saveData();
      renderAll();
      renderDrawerTab();
    });
    drawerBody.querySelectorAll("[data-del-blog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.blog.splice(Number(btn.dataset.delBlog), 1);
        saveData();
        renderAll();
        renderDrawerTab();
      });
    });
    return;
  }

  if (activeTab === "security") {
    drawerBody.innerHTML = `
      <form id="passForm" class="form-group">
        <label>Đổi mật khẩu Admin</label>
        <input name="newPass" type="password" class="input" placeholder="Mật khẩu mới (tối thiểu 4 ký tự)" minlength="4" required />
        <button type="submit" class="btn btn-primary">Cập nhật mật khẩu</button>
      </form>
      <div class="form-group">
        <label>Sao lưu &amp; Khôi phục dữ liệu</label>
        <button id="exportBtn" type="button" class="btn btn-ghost">Xuất dữ liệu JSON</button>
        <button id="resetAllBtn" type="button" class="btn btn-danger">Khôi phục mặc định (Xóa hết)</button>
      </div>
    `;
    document.getElementById("passForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const np = new FormData(e.target).get("newPass");
      localStorage.setItem(PASS_KEY, np);
      e.target.reset();
      alert("Đã đổi mật khẩu Admin thành công!");
    });
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "thaihung-portfolio-backup.json";
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("resetAllBtn").addEventListener("click", () => {
      if (confirm("Khôi phục toàn bộ dữ liệu về mặc định ban đầu?")) {
        state = structuredClone(DEFAULT_DATA);
        saveData();
        renderAll();
        renderDrawerTab();
      }
    });
  }
}

// ===== Init =====
renderAll();
checkHashAdmin();