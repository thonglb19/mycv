(function () {
  "use strict";

  const LANG_KEY = "lbt-lang";
  const $ = (id) => document.getElementById(id);

  /* Chống chèn HTML: mọi nội dung đều được escape trước khi đưa vào trang */
  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* Tô vàng nội dung mẫu [[...]] để dễ thấy chỗ cần thay */
  function txt(str) {
    return esc(str).replace(/\[\[(.+?)\]\]/g, '<span class="todo">$1</span>');
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  }

  function timelineItem(item) {
    const points = (item.points || []).map((p) => `<li>${txt(p)}</li>`).join("");
    return `<div class="tl-item">
      <div class="tl-period">${txt(item.period)}</div>
      <h3>${txt(item.role)}</h3>
      <div class="tl-org">${txt(item.org)}</div>
      ${points ? `<ul>${points}</ul>` : ""}
    </div>`;
  }

  function render(lang) {
    const c = CONTENT[lang];
    document.documentElement.lang = lang;
    document.title = c.meta.title;
    document.querySelector('meta[name="description"]').content = c.meta.description;

    // Nhãn cố định (menu, nút...)
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = getByPath(c, el.dataset.i18n);
      if (v !== undefined) el.textContent = v;
    });

    $("profileName").innerHTML = txt(c.profile.name);
    $("profileTitle").innerHTML = txt(c.profile.title);
    $("profileSummary").innerHTML = txt(c.profile.summary);

    $("aboutText").innerHTML = c.about.map((p) => `<p>${txt(p)}</p>`).join("");
    $("facts").innerHTML = c.facts
      .map((f) => `<li><strong>${txt(f.label)}</strong>${txt(f.value)}</li>`).join("");

    $("experienceList").innerHTML = c.experience.map(timelineItem).join("");
    $("educationList").innerHTML = c.education.map(timelineItem).join("");

    $("projectList").innerHTML = c.projects.map((p) => {
      const title = p.link
        ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${txt(p.name)}</a>`
        : txt(p.name);
      const result = p.result
        ? `<div class="card-result"><strong>${lang === "vi" ? "Kết quả" : "Outcome"}:</strong> ${txt(p.result)}</div>`
        : "";
      const tags = (p.tech || []).map((t) => `<span class="tag">${txt(t)}</span>`).join("");
      return `<article class="card">
        <h3>${title}</h3>
        <div class="card-role">${txt(p.role)}</div>
        <p>${txt(p.desc)}</p>
        ${result}
        <div class="tags">${tags}</div>
      </article>`;
    }).join("");

    $("skillList").innerHTML = c.skills.map((s) =>
      `<div class="skill-group"><h3>${txt(s.group)}</h3>
        <div class="tags">${s.items.map((i) => `<span class="tag">${txt(i)}</span>`).join("")}</div>
      </div>`).join("");

    $("contactList").innerHTML = c.contacts.map((ct) => {
      const external = /^https?:/.test(ct.href) ? ' target="_blank" rel="noopener"' : "";
      return `<li><a href="${esc(ct.href)}"${external}>${esc(ct.label)}</a></li>`;
    }).join("");

    // Nút ngôn ngữ hiển thị ngôn ngữ sẽ chuyển sang
    $("langBtn").textContent = lang === "vi" ? "EN" : "VI";
    localStorage.setItem(LANG_KEY, lang);
  }

  function initialLang() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && CONTENT[saved]) return saved;
    return (navigator.language || "vi").toLowerCase().startsWith("vi") ? "vi" : "en";
  }

  let current = initialLang();
  render(current);

  $("langBtn").addEventListener("click", () => {
    current = current === "vi" ? "en" : "vi";
    render(current);
  });

  // Menu trên điện thoại
  const navLinks = $("navLinks");
  $("menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") navLinks.classList.remove("open");
  });

  // Đánh dấu mục menu đang xem
  const links = [...navLinks.querySelectorAll("a")];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

  $("year").textContent = new Date().getFullYear();
})();
