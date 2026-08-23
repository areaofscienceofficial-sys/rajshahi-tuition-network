/* =========================================================
   Rajshahi Tuition Network — site behaviour
   ========================================================= */

/* ---------- mobile nav ---------- */
function initNav(){
  const burger = document.querySelector(".burger");
  const links = document.querySelector("nav.links");
  if(!burger || !links) return;
  burger.addEventListener("click", () => links.classList.toggle("open"));

  // highlight active link
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav.links a").forEach(a=>{
    if(a.getAttribute("href") === here) a.classList.add("active");
  });
}

/* ---------- helpers ---------- */
const statusLabel = { new:"নতুন", urgent:"জরুরি", filled:"পূর্ণ হয়েছে" };
const statusTagClass = { new:"tag-new", urgent:"tag-urgent", filled:"tag-filled" };

function tuitionCard(t){
  return `
  <article class="notice-card" data-institution="${t.preferredTutor}" data-status="${t.status}">
    <div class="notice-top">
      <span class="notice-id">#${t.id}</span>
      <span class="tag ${statusTagClass[t.status] || 'tag-new'}">${statusLabel[t.status] || 'নতুন'}</span>
    </div>
    <h3>${t.studentClass}</h3>
    <p class="notice-sub">${t.subjects}</p>
    <div class="meta-list">
      <div class="meta-item"><span class="k">এলাকা</span><span class="v">${t.area}</span></div>
      <div class="meta-item"><span class="k">সপ্তাহে দিন</span><span class="v">${t.daysPerWeek} দিন</span></div>
      <div class="meta-item"><span class="k">সময়</span><span class="v">${t.duration}</span></div>
      <div class="meta-item"><span class="k">পছন্দ</span><span class="v">${t.preferredTutor}</span></div>
    </div>
    <div class="notice-foot">
      <span class="salary">${t.salary}</span>
      <a class="btn btn-outline btn-sm" href="contact.html?ref=${encodeURIComponent(t.id)}">যোগাযোগ করুন</a>
    </div>
  </article>`;
}

function tutorCard(t){
  const initials = t.name.trim().split(" ").slice(-2).map(w=>w[0]).join("");
  const stars = "★".repeat(Math.round(t.rating)) + "☆".repeat(5-Math.round(t.rating));
  return `
  <article class="id-card" data-institution="${t.institution}">
    <div class="id-card-top">
      <div class="id-badge">${t.institution}</div>
      <div class="who">
        <div class="name">${t.name}</div>
        <div class="inst">${t.institution} · ${t.department}</div>
      </div>
    </div>
    <div class="id-card-body">
      <div class="subject-pills">
        ${t.subjects.map(s=>`<span class="pill">${s}</span>`).join("")}
      </div>
      <div class="id-row"><span class="k">শ্রেণি পড়ান</span><span class="v">${t.levels}</span></div>
      <div class="id-row"><span class="k">অভিজ্ঞতা</span><span class="v">${t.experience}</span></div>
      <div class="id-row"><span class="k">এলাকা</span><span class="v">${t.areas}</span></div>
      <div class="id-row"><span class="k">রেটিং</span><span class="v">${stars} (${t.rating})</span></div>
      <div class="id-row"><span class="k">টিউটর আইডি</span><span class="v">${t.id}</span></div>
    </div>
  </article>`;
}

/* ---------- home page: latest previews ---------- */
function renderHomePreviews(){
  const tuitionEl = document.getElementById("home-tuitions");
  if(tuitionEl){
    const active = TUITIONS.filter(t=>t.status!=="filled").slice(0,6);
    tuitionEl.innerHTML = active.map(tuitionCard).join("");
  }
  const tutorEl = document.getElementById("home-tutors");
  if(tutorEl){
    tutorEl.innerHTML = TUTORS.slice(0,6).map(tutorCard).join("");
  }
  const statTuitions = document.getElementById("stat-tuitions");
  const statTutors = document.getElementById("stat-tutors");
  if(statTuitions) statTuitions.textContent = TUITIONS.filter(t=>t.status!=="filled").length + "+";
  if(statTutors) statTutors.textContent = TUTORS.length + "+";
}

/* ---------- tuitions page: full list + filters ---------- */
function initTuitionsPage(){
  const grid = document.getElementById("tuition-grid");
  if(!grid) return;

  const classFilter = document.getElementById("filter-class");
  const areaFilter = document.getElementById("filter-area");
  const instFilter = document.getElementById("filter-institution");
  const searchInput = document.getElementById("filter-search");

  function uniqueOptions(field){
    return [...new Set(TUITIONS.map(t=>t[field]))];
  }
  if(areaFilter){
    uniqueOptions("area").forEach(a=>{
      const o = document.createElement("option"); o.value=a; o.textContent=a; areaFilter.appendChild(o);
    });
  }

  function apply(){
    const cls = classFilter ? classFilter.value : "";
    const area = areaFilter ? areaFilter.value : "";
    const inst = instFilter ? instFilter.value : "";
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = TUITIONS.filter(t=>{
      if(cls && t.studentClass !== cls) return false;
      if(area && t.area !== area) return false;
      if(inst && t.preferredTutor !== inst) return false;
      if(q && !(t.subjects.toLowerCase().includes(q) || t.studentClass.toLowerCase().includes(q) || t.area.toLowerCase().includes(q))) return false;
      return true;
    });

    grid.innerHTML = filtered.length
      ? filtered.map(tuitionCard).join("")
      : `<div class="empty-state">কোনো টিউশন পাওয়া যায়নি। ফিল্টার পরিবর্তন করে দেখুন।</div>`;
  }

  [classFilter, areaFilter, instFilter].forEach(el=> el && el.addEventListener("change", apply));
  if(searchInput) searchInput.addEventListener("input", apply);

  apply();
}

/* ---------- tutors page: full list + filters ---------- */
function initTutorsPage(){
  const grid = document.getElementById("tutor-grid");
  if(!grid) return;

  const instFilter = document.getElementById("filter-tutor-institution");
  const subjectFilter = document.getElementById("filter-tutor-subject");

  function uniqueSubjects(){
    const all = TUTORS.flatMap(t=>t.subjects);
    return [...new Set(all)];
  }
  if(subjectFilter){
    uniqueSubjects().forEach(s=>{
      const o = document.createElement("option"); o.value=s; o.textContent=s; subjectFilter.appendChild(o);
    });
  }

  function apply(){
    const inst = instFilter ? instFilter.value : "";
    const subj = subjectFilter ? subjectFilter.value : "";
    const filtered = TUTORS.filter(t=>{
      if(inst && t.institution !== inst) return false;
      if(subj && !t.subjects.includes(subj)) return false;
      return true;
    });
    grid.innerHTML = filtered.length
      ? filtered.map(tutorCard).join("")
      : `<div class="empty-state">কোনো টিউটর পাওয়া যায়নি। ফিল্টার পরিবর্তন করে দেখুন।</div>`;
  }

  [instFilter, subjectFilter].forEach(el=> el && el.addEventListener("change", apply));
  apply();
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  renderHomePreviews();
  initTuitionsPage();
  initTutorsPage();
});
