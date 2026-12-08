const CURRENT_USER = "Ahadjon";

let ideas = [
  {
    id: 1,
    title: "Qorong'i rejim (Dark Mode) qo'shish",
    desc: "Tungi vaqtda ko'zni charchatmaydigan qorong'i interfeys rejimi kerak.",
    status: "Rejalashtirilgan",
    voters: ["Alisher", "Madina", "Sardor"],
    release: null,
    mergedFrom: []
  },
  {
    id: 2,
    title: "Tungi tema / Qorong'i rejim interfeysi",
    desc: "Sozlamalarda qorong'i mavzuga o'tish tugmasi bo'lsin.",
    status: "Ko'rib chiqilmoqda",
    voters: ["Madina", "Dilshod"],
    release: null,
    mergedFrom: []
  },
  {
    id: 3,
    title: "Tezkor klaviatura yorliqlari",
    desc: "Sahifalar o'rtasida klaviatura orqali tez o'tish imkoniyati.",
    status: "Ishlab chiqilmoqda",
    voters: ["Alisher", "Jamshid", "Nilufar", "Sardor"],
    release: null,
    mergedFrom: []
  },
  {
    id: 4,
    title: "Hisobotlarni Excel (XLSX) yuklab olish",
    desc: "Oylik statistika jadvalini bir tugma bilan eksport qilish.",
    status: "Chiqarilgan",
    voters: ["Dilshod", "Nilufar", "Ahadjon", "Kamola", "Botir"],
    release: "v1.1.0 — Eksport va hisobotlar",
    mergedFrom: []
  }
];

function showMsg(text, isError = false) {
  const el = document.getElementById("global-msg");
  el.innerHTML = `<div class="alert ${isError ? "alert-error" : "alert-ok"}">${text}</div>`;
  setTimeout(() => { el.innerHTML = ""; }, 6000);
}

function showTab(tab) {
  ["board", "roadmap", "admin"].forEach(t => {
    document.getElementById("view-" + t).classList.toggle("hidden", t !== tab);
    document.getElementById("tab-" + t).classList.toggle("active", t === tab);
  });
  renderAll();
}

function findSimilar(title) {
  const q = title.trim().toLowerCase();
  if (q.length < 4) return null;
  return ideas.find(i =>
    i.title.toLowerCase().includes(q) ||
    (q.includes("qorong") && i.title.toLowerCase().includes("qorong")) ||
    (q.includes("dark") && i.title.toLowerCase().includes("dark"))
  );
}

function checkLiveDuplicate() {
  const title = document.getElementById("new-title").value;
  const dup = findSimilar(title);
  const box = document.getElementById("dup-warning");
  if (dup) {
    box.innerHTML = `<div class="alert alert-error" style="margin-bottom:0;padding:10px 12px;font-size:13px;">
      <strong>O‘xshash taklif mavjud:</strong> #${dup.id} «${dup.title}» (${dup.voters.length} ovoz).
      <div style="margin-top:6px;">
        <button class="btn-primary" style="padding:5px 10px;font-size:12px;" onclick="vote(${dup.id}); document.getElementById('new-title').value=''; checkLiveDuplicate();">
          Mavjud taklifga ovoz berish
        </button>
      </div>
    </div>`;
  } else {
    box.innerHTML = "";
  }
}

function submitIdea() {
  const title = document.getElementById("new-title").value.trim();
  const desc = document.getElementById("new-desc").value.trim();

  if (title.length < 5) {
    showMsg("Rad etildi: Taklif sarlavhasi kamida 5 ta belgidan iborat bo‘lishi kerak.", true);
    return;
  }
  if (desc.length < 10) {
    showMsg("Rad etildi: Izoh kamida 10 ta belgidan iborat bo‘lishi kerak.", true);
    return;
  }

  const dup = findSimilar(title);
  if (dup) {
    showMsg(`Rad etildi: «${dup.title}» (#${dup.id}) taklifi allaqachon mavjud. Mavjud taklifga ovoz bering.`, true);
    return;
  }

  const nextId = ideas.length ? Math.max(...ideas.map(i => i.id)) + 1 : 1;
  ideas.unshift({
    id: nextId,
    title,
    desc,
    status: "Ko'rib chiqilmoqda",
    voters: [CURRENT_USER],
    release: null,
    mergedFrom: []
  });

  document.getElementById("new-title").value = "";
  document.getElementById("new-desc").value = "";
  document.getElementById("dup-warning").innerHTML = "";
  showMsg(`Qabul qilindi: #${nextId} «${title}» ro‘yxatga qo‘shildi.`);
  renderAll();
}

function vote(id) {
  const idea = ideas.find(i => i.id === id);
  if (!idea) return;
  if (idea.voters.includes(CURRENT_USER)) {
    idea.voters = idea.voters.filter(v => v !== CURRENT_USER);
    showMsg(`#${idea.id} taklifidan ovozingiz qaytarib olindi.`);
  } else {
    idea.voters.push(CURRENT_USER);
    showMsg(`Qabul qilindi: #${idea.id} «${idea.title}» taklifiga ovoz berildi.`);
  }
  renderAll();
}

function mergeIdeas() {
  const targetId = Number(document.getElementById("merge-target").value);
  const sourceId = Number(document.getElementById("merge-source").value);

  if (targetId === sourceId) {
    showMsg("Rad etildi: Taklifni o‘ziga birlashtirib bo‘lmaydi. Boshqa dublikat tanlang.", true);
    return;
  }

  const target = ideas.find(i => i.id === targetId);
  const source = ideas.find(i => i.id === sourceId);
  const beforeCount = target.voters.length + source.voters.length;
  const uniqueVoters = Array.from(new Set([...target.voters, ...source.voters]));

  target.voters = uniqueVoters;
  target.mergedFrom.push(`#${source.id} (${source.title})`);
  ideas = ideas.filter(i => i.id !== sourceId);

  showMsg(`Birlashtirildi (B02): #${source.id} → #${target.id}. Jami ${beforeCount} ta ovozdan ${uniqueVoters.length} ta noyob ovoz qoldi.`);
  renderAll();
}

function updateStatusAndRelease() {
  const id = Number(document.getElementById("status-idea").value);
  const newStatus = document.getElementById("status-new").value;
  const rel = document.getElementById("release-tag").value.trim();
  const idea = ideas.find(i => i.id === id);

  if (newStatus === "Chiqarilgan" && !rel) {
    showMsg("Rad etildi (B03): Chiqarilgan funksiya uchun reliz versiyasini kiriting.", true);
    return;
  }

  idea.status = newStatus;
  if (newStatus === "Chiqarilgan") {
    idea.release = rel;
    showMsg(`Yangilandi: #${idea.id} «Chiqarilgan» holatiga o‘tdi va «${rel}» reliziga bog‘landi.`);
  } else {
    idea.release = null;
    showMsg(`Yangilandi: #${idea.id} holati «${newStatus}» etib belgilandi.`);
  }
  renderAll();
}

function badgeClass(st) {
  if (st === "Rejalashtirilgan") return "st-planned";
  if (st === "Ishlab chiqilmoqda") return "st-progress";
  if (st === "Chiqarilgan") return "st-released";
  return "st-review";
}

function renderBoard() {
  const q = document.getElementById("search-input").value.toLowerCase();
  const flt = document.getElementById("status-filter").value;
  const list = document.getElementById("ideas-list");

  const filtered = ideas.filter(i =>
    (flt === "ALL" || i.status === flt) &&
    (i.title.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q))
  );

  document.getElementById("ideas-count").textContent = `Jami: ${filtered.length} ta taklif`;

  list.innerHTML = filtered.map(i => `
    <div class="idea-item">
      <div class="vote-btn ${i.voters.includes(CURRENT_USER) ? "voted" : ""}" onclick="vote(${i.id})">
        <div class="vote-arrow">▲</div>
        <div class="vote-num">${i.voters.length}</div>
      </div>
      <div style="flex:1;">
        <div class="idea-header">
          <span class="idea-title">#${i.id} ${i.title}</span>
          <span class="badge ${badgeClass(i.status)}">${i.status}</span>
        </div>
        <p class="idea-desc">${i.desc}</p>
        <div class="idea-meta">
          Ovoz berganlar: ${i.voters.join(", ")}
          ${i.mergedFrom.length ? ` • Birlashtirilgan: ${i.mergedFrom.join(", ")}` : ""}
          ${i.release ? ` • <strong>Reliz: ${i.release}</strong>` : ""}
        </div>
      </div>
    </div>
  `).join("") || "<p class='hint-text'>So‘rovingizga mos taklif topilmadi.</p>";
}

function renderRoadmap() {
  const cols = [
    { key: "Rejalashtirilgan", label: "Rejalashtirilganlar" },
    { key: "Ishlab chiqilmoqda", label: "Ishlab chiqilmoqda" },
    { key: "Chiqarilgan", label: "Chiqarilgan" }
  ];

  document.getElementById("roadmap-cols").innerHTML = cols.map(col => {
    const items = ideas.filter(i => i.status === col.key);
    return `<div class="roadmap-col">
      <h3><span>${col.label}</span><span>${items.length}</span></h3>
      ${items.map(i => `<div class="mini-card">
        <strong style="font-size:14px;">#${i.id} ${i.title}</strong>
        <div class="idea-meta" style="margin-top:4px;">Ovozlar: ${i.voters.length} ${i.release ? "• " + i.release : ""}</div>
      </div>`).join("") || "<p class='hint-text'>Hozircha taklif yo‘q</p>"}
    </div>`;
  }).join("");

  const released = ideas.filter(i => i.status === "Chiqarilgan");
  document.getElementById("changelog-list").innerHTML = released.map(i => `
    <div class="idea-item" style="margin-bottom:10px;">
      <div>
        <span class="badge st-released">${i.release || "Reliz"}</span>
        <h4 style="margin:8px 0 4px;font-size:16px;">#${i.id} ${i.title} (${i.voters.length} ta ovoz asosida chiqarildi)</h4>
        <p class="idea-desc" style="margin:0;">${i.desc}</p>
      </div>
    </div>
  `).join("") || "<p class='hint-text'>Hozircha chiqarilgan relizlar yo‘q.</p>";
}

function renderAdmin() {
  const opts = ideas.map(i => `<option value="${i.id}">#${i.id} ${i.title} (${i.voters.length} ovoz)</option>`).join("");
  document.getElementById("merge-target").innerHTML = opts;
  document.getElementById("merge-source").innerHTML = opts;
  if (ideas.length > 1) document.getElementById("merge-source").selectedIndex = 1;
  document.getElementById("status-idea").innerHTML = opts;
}

function renderAll() {
  renderBoard();
  renderRoadmap();
  renderAdmin();
}

renderAll();