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

function toggleNewForm() {
  document.getElementById("new-idea-box").classList.toggle("hidden");
  document.getElementById("dup-warning").innerHTML = "";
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
    box.innerHTML = `<div class="alert alert-error">
      <strong>O‘xshash taklif topildi!</strong> Sabab: <em>#${dup.id} "${dup.title}"</em> (${dup.voters.length} ta ovoz) allaqachon mavjud.
      <br/>Keyingi amal: Dublikat ochmasdan mavjud taklifga ovoz bering:
      <button class="btn" style="margin-top:6px;padding:5px 10px;" onclick="vote(${dup.id}); toggleNewForm();">#${dup.id} ga ovoz berish</button>
    </div>`;
  } else {
    box.innerHTML = "";
  }
}

function submitIdea() {
  const title = document.getElementById("new-title").value.trim();
  const desc = document.getElementById("new-desc").value.trim();
  if (title.length < 5 || desc.length < 10) {
    showMsg("Rad etildi: Sarlavha kamida 5 ta, tavsif kamida 10 ta belgidan iborat bo‘lishi kerak.", true);
    return;
  }
  const dup = findSimilar(title);
  if (dup) {
    showMsg(`Rad etildi: "${dup.title}" (#${dup.id}) taklifi allaqachon mavjud. Mavjud taklifga ovoz bering.`, true);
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
  toggleNewForm();
  showMsg(`Qabul qilindi: #${nextId} "${title}" doskaga qo‘shildi.`);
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
    showMsg(`Qabul qilindi: #${idea.id} "${idea.title}" taklifiga ovoz berildi.`);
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
  showMsg(`Birlashtirildi (B02): #${source.id} → #${target.id}. Jami ${beforeCount} ta xom ovozdan ${uniqueVoters.length} ta noyob ovoz qoldi (takroriy ovoz 1 marta sanaldi).`);
  renderAll();
}

function updateStatusAndRelease() {
  const id = Number(document.getElementById("status-idea").value);
  const newStatus = document.getElementById("status-new").value;
  const rel = document.getElementById("release-tag").value.trim();
  const idea = ideas.find(i => i.id === id);
  idea.status = newStatus;
  if (newStatus === "Chiqarilgan") {
    if (!rel) {
      showMsg("Rad etildi (B03): Chiqarilgan funksiya uchun reliz versiyasini kiriting.", true);
      return;
    }
    idea.release = rel;
    showMsg(`Yangilandi: #${idea.id} "Chiqarilgan" holatiga o‘tdi va "${rel}" reliziga bog‘landi.`);
  } else {
    idea.release = null;
    showMsg(`Yangilandi: #${idea.id} holati "${newStatus}" etib belgilandi.`);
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
  list.innerHTML = filtered.map(i => `
    <div class="card">
      <div class="vote-box ${i.voters.includes(CURRENT_USER) ? "voted" : ""}" onclick="vote(${i.id})">
        <div>▲</div><div>${i.voters.length}</div>
      </div>
      <div style="flex:1;">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong>#${i.id} ${i.title}</strong>
          <span class="badge ${badgeClass(i.status)}">${i.status}</span>
        </div>
        <p style="margin:6px 0;font-size:14px;color:#334155;">${i.desc}</p>
        <div class="meta">Ovoz berganlar: ${i.voters.join(", ")}
          ${i.mergedFrom.length ? ` | Birlashtirilgan: ${i.mergedFrom.join(", ")}` : ""}
          ${i.release ? ` | <strong>Reliz: ${i.release}</strong>` : ""}
        </div>
      </div>
    </div>
  `).join("") || "<p>Mos taklif topilmadi.</p>";
}

function renderRoadmap() {
  const cols = ["Rejalashtirilgan", "Ishlab chiqilmoqda", "Chiqarilgan"];
  document.getElementById("roadmap-cols").innerHTML = cols.map(st => {
    const items = ideas.filter(i => i.status === st);
    return `<div class="col">
      <h3 style="margin-top:0;">${st} (${items.length})</h3>
      ${items.map(i => `<div style="padding:8px;border:1px solid #e2e8f0;border-radius:6px;margin-bottom:8px;">
        <strong>#${i.id} ${i.title}</strong>
        <div class="meta">Ovozlar: ${i.voters.length} ${i.release ? "| " + i.release : ""}</div>
      </div>`).join("") || "<p class='meta'>Hozircha yo‘q</p>"}
    </div>`;
  }).join("");

  const released = ideas.filter(i => i.status === "Chiqarilgan");
  document.getElementById("changelog-list").innerHTML = released.map(i => `
    <div class="card">
      <div>
        <span class="badge st-released">${i.release || "Reliz"}</span>
        <h4 style="margin:8px 0 4px;">#${i.id} ${i.title} (${i.voters.length} ta ovoz asosida chiqarildi)</h4>
        <p style="margin:0;font-size:14px;color:#334155;">${i.desc}</p>
      </div>
    </div>
  `).join("");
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