const STORAGE_KEY = "cycle-note-v1";

const comfortOptions = [
  {
    id: "annoyed",
    label: "很烦",
    title: "先把世界调小声一点",
    lines: ["离开争执现场 10 分钟。", "先喝水、洗脸或洗澡。", "今天不要急着做重大决定。"],
  },
  {
    id: "cry",
    label: "想哭",
    title: "可以先不用解释",
    lines: ["允许自己哭一会儿。", "抱一个热水袋或裹一条毯子。", "把想说的话先写下来，不急着发。"],
  },
  {
    id: "anxious",
    label: "焦虑",
    title: "先回到身体里",
    lines: ["慢慢呼气 6 次。", "把今天必须做的事减到 1 件。", "吃点热的，别空腹硬撑。"],
  },
  {
    id: "angry",
    label: "想发火",
    title: "情绪是真的，结论可以晚点再信",
    lines: ["先别立刻回消息。", "把话存在备忘录，半小时后再看。", "如果可以，先出门走一小圈。"],
  },
];

const knowledgeCards = [
  {
    tag: "经前情绪",
    title: "经前为什么容易烦？",
    source: "Office on Women's Health",
    url: "https://womenshealth.gov/menstrual-cycle/premenstrual-syndrome",
    summary: "适合想了解 PMS、情绪波动、烦躁、想哭和身体不舒服为什么会集中在经前的人。",
    points: [
      "PMS 可能包含身体症状和情绪症状，常见于月经前一到两周。",
      "经前烦躁、焦虑、低落、哭泣和睡眠变化都可能出现。",
      "如果症状影响日常生活，建议带着记录去问医生。",
    ],
  },
  {
    tag: "周期基础",
    title: "月经周期怎么算？什么算规律？",
    source: "Office on Women's Health",
    url: "https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle",
    summary: "适合想搞清楚“周期从哪天算起”“为什么每个月不完全一样”的时候看。",
    points: [
      "周期从月经第一天开始算，到下一次月经前一天结束。",
      "不同人周期不一样，且同一个人每个月也可能波动。",
      "持续记录开始日期、结束日期、疼痛和出血量，最有助于发现规律。",
    ],
  },
  {
    tag: "痛经",
    title: "痛经怎么缓解？什么时候要问医生？",
    source: "MedlinePlus",
    url: "https://medlineplus.gov/periodpain.html",
    summary: "适合经期腹痛、腰痛、恶心、头痛，或者想知道什么情况不该硬扛的时候看。",
    points: [
      "热敷、热水澡、适度活动和放松练习可能有帮助。",
      "部分人可使用非处方止痛药，但有胃病、出血问题等情况要先问医生。",
      "如果疼痛突然变重、影响生活、伴随发热，或非经期也痛，应及时就医。",
    ],
  },
  {
    tag: "经前照顾",
    title: "PMS 可以怎么自我照顾？",
    source: "MedlinePlus",
    url: "https://medlineplus.gov/premenstrualsyndrome.html",
    summary: "适合你已经知道自己经前容易烦，想提前做一点低成本准备的时候看。",
    points: [
      "规律运动、足够睡眠、健康饮食可能帮助减轻部分 PMS 症状。",
      "经前两周减少盐、咖啡因、糖和酒精，对一些人有帮助。",
      "不要自己乱吃补充剂或草药，尤其是正在用药时要先问医生。",
    ],
  },
  {
    tag: "异常提醒",
    title: "哪些月经问题值得记录并咨询？",
    source: "Office on Women's Health",
    url: "https://womenshealth.gov/menstrual-cycle/period-problems",
    summary: "适合经期变长、出血变多、周期乱、非经期出血，或者不知道要不要问医生的时候看。",
    points: [
      "周期、出血量、疼痛程度和是否影响工作生活，都值得记录。",
      "出血量突然明显增加、经期常常很长、非经期出血，都建议咨询。",
      "就诊时直接给医生看最近几次记录，比凭记忆描述更清楚。",
    ],
  },
  {
    tag: "PMS",
    title: "PMS 和 PMDD 有什么区别？",
    source: "Mayo Clinic",
    url: "https://www.mayoclinic.org/diseases-conditions/premenstrual-syndrome/symptoms-causes/syc-20376780",
    summary: "适合经前情绪很明显，担心自己是不是“太严重了”的时候看。",
    points: [
      "PMS 症状可轻可重，情绪和身体症状都可能出现。",
      "如果症状严重到影响生活、人际关系或工作学习，要认真对待。",
      "强烈低落、绝望或伤害自己的念头，不要只当成 PMS，应尽快求助。",
    ],
  },
  {
    tag: "简单入门",
    title: "月经到底是什么？",
    source: "Planned Parenthood",
    url: "https://www.plannedparenthood.org/learn/health-and-wellness/menstruation",
    summary: "适合想看更口语、更基础的月经科普时看。",
    points: [
      "用比较容易懂的方式解释月经、经血和周期。",
      "适合作为入门阅读，也适合分享给刚开始了解月经的人。",
      "如果只想快速搞懂基本概念，可以先看这篇。",
    ],
  },
  {
    tag: "英国 NHS",
    title: "PMS 的症状和处理方式",
    source: "NHS",
    url: "https://www.nhs.uk/conditions/pre-menstrual-syndrome/",
    summary: "适合想看简明版官方说明，快速了解 PMS 症状、生活调整和何时求医。",
    points: [
      "NHS 页面通常很短，适合快速看重点。",
      "内容覆盖经前身体不适、情绪变化和常见处理方式。",
      "如果 PMS 明显影响生活，可以把症状记录下来再咨询医生。",
    ],
  },
];

const defaultState = {
  periods: [],
  dailyLogs: [],
};

let state = loadState();
let activeView = "today";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function todayISO() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

function parseDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(value) {
  if (!value) return "未记录";
  const date = parseDate(value);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function dayDiff(start, end) {
  const a = parseDate(start);
  const b = parseDate(end);
  if (!a || !b) return null;
  return Math.round((b - a) / 86400000);
}

function inclusiveDays(start, end) {
  const diff = dayDiff(start, end);
  if (diff === null) return null;
  return Math.max(1, diff + 1);
}

function addDays(value, days) {
  const date = parseDate(value);
  if (!date) return null;
  date.setDate(date.getDate() + days);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function sortPeriods(periods = state.periods) {
  return [...periods].sort((a, b) => b.startDate.localeCompare(a.startDate));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      periods: Array.isArray(parsed.periods) ? parsed.periods : [],
      dailyLogs: Array.isArray(parsed.dailyLogs) ? parsed.dailyLogs : [],
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getStats() {
  const periods = sortPeriods().filter((item) => item.startDate);
  const completed = periods.filter((item) => item.endDate);
  const durations = completed
    .map((item) => inclusiveDays(item.startDate, item.endDate))
    .filter((value) => Number.isFinite(value));
  const intervals = [];
  const oldestFirst = [...periods].sort((a, b) => a.startDate.localeCompare(b.startDate));

  for (let index = 1; index < oldestFirst.length; index += 1) {
    const diff = dayDiff(oldestFirst[index - 1].startDate, oldestFirst[index].startDate);
    if (diff && diff > 12 && diff < 80) intervals.push(diff);
  }

  const avgDuration = durations.length ? Math.round(avg(durations)) : null;
  const avgCycle = intervals.length ? Math.round(avg(intervals)) : null;
  const last = periods[0] || null;
  const predictedStart = last ? addDays(last.startDate, avgCycle || 28) : null;
  const currentDay = last ? dayDiff(last.startDate, todayISO()) + 1 : null;
  const daysUntilNext = predictedStart ? dayDiff(todayISO(), predictedStart) : null;

  return { periods, completed, avgDuration, avgCycle, last, predictedStart, currentDay, daysUntilNext };
}

function avg(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function getPhase(stats) {
  if (!stats.last) return { label: "还没有记录", title: "先记一次开始日期", copy: "之后我会帮你算周期、经期和下次预计日期。" };

  const today = todayISO();
  if (!stats.last.endDate) {
    const days = inclusiveDays(stats.last.startDate, today);
    return { label: "经期中", title: `第 ${days} 天`, copy: "如果今天结束了，点一下“结束了”就好。" };
  }

  if (dayDiff(today, stats.last.endDate) >= 0) {
    const days = inclusiveDays(stats.last.startDate, stats.last.endDate);
    return { label: "本次已记录", title: `这次 ${days} 天`, copy: "辛苦了。之后我会继续帮你记下次预计日期。" };
  }

  if (stats.daysUntilNext !== null && stats.daysUntilNext >= 0 && stats.daysUntilNext <= 5) {
    return { label: "经前保护", title: `预计 ${stats.daysUntilNext || "今天"} 天后来`, copy: "这几天情绪可能更容易被放大，先降低对自己的要求。" };
  }

  if (stats.daysUntilNext !== null && stats.daysUntilNext < 0) {
    return { label: "可能快来了", title: `预计日期已过 ${Math.abs(stats.daysUntilNext)} 天`, copy: "如果已经来了，点“来了”；如果没有，也不用急，周期偶尔波动很常见。" };
  }

  if (stats.currentDay && stats.currentDay >= 10 && stats.currentDay <= 17) {
    return { label: "排卵期附近", title: `本周期第 ${stats.currentDay} 天`, copy: "这只是按平均周期估算，不等于医学诊断。" };
  }

  return { label: "周期记录中", title: stats.predictedStart ? `预计 ${formatDate(stats.predictedStart)} 来` : "继续记录几次会更准", copy: "下一次来了时，点一下首页的大按钮就行。" };
}

function render() {
  const stats = getStats();
  const phase = getPhase(stats);
  const today = parseDate(todayISO());
  $("#todayLabel").textContent = `${today.getMonth() + 1}月${today.getDate()}日`;
  $("#phaseLabel").textContent = phase.label;
  $("#primaryStatus").textContent = phase.title;
  $("#secondaryStatus").textContent = phase.copy;
  $("#cycleDay").textContent = stats.currentDay || "--";

  renderPms(stats);
  renderRecent(stats);
  renderRecords(stats.periods);
  renderKnowledgePage();
  renderKnowledgePeek(stats);
}

function renderPms(stats) {
  const panel = $("#pmsPanel");
  const isPms = stats.daysUntilNext !== null && stats.daysUntilNext >= 0 && stats.daysUntilNext <= 5;
  panel.hidden = !isPms;
  if (!isPms) return;
  $("#pmsTitle").textContent = stats.daysUntilNext === 0 ? "可能就是今天，先照顾自己" : `还有 ${stats.daysUntilNext} 天左右，进入保护模式`;
  $("#pmsCopy").textContent = "情绪更容易冒出来时，先暂停、喝水、少做重大决定。";
  $("#comfortButtons").innerHTML = comfortOptions
    .map((item) => `<button type="button" data-comfort="${item.id}">${item.label}</button>`)
    .join("");
}

function renderRecent(stats) {
  if (!stats.last) {
    $("#lastPeriodSummary").textContent = "暂无记录";
    return;
  }
  const length = stats.last.endDate ? `${inclusiveDays(stats.last.startDate, stats.last.endDate)} 天` : "进行中";
  $("#lastPeriodSummary").textContent = `${formatDate(stats.last.startDate)} - ${formatDate(stats.last.endDate)}，${length}`;
}

function renderRecords(periods) {
  const list = $("#recordList");
  if (!periods.length) {
    list.innerHTML = `<div class="empty-state form-box">还没有记录。第一次只需要点首页的“来了”。</div>`;
    return;
  }

  list.innerHTML = periods
    .map((item) => {
      const duration = item.endDate ? `${inclusiveDays(item.startDate, item.endDate)} 天` : "进行中";
      const details = [item.flow && `流量：${item.flow}`, item.pain && `疼痛：${item.pain}`, item.mood && `情绪：${item.mood}`]
        .filter(Boolean)
        .join(" · ");
      return `
        <article class="record-card">
          <div class="record-main">
            <div>
              <strong>${formatDate(item.startDate)} - ${formatDate(item.endDate)}</strong>
              <div class="record-meta">${duration}${details ? ` · ${details}` : ""}</div>
            </div>
          </div>
          ${item.notes ? `<p class="record-meta">${escapeHTML(item.notes)}</p>` : ""}
          <div class="record-actions">
            <button type="button" data-edit="${item.id}">编辑</button>
            <button class="danger" type="button" data-delete="${item.id}">删除</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderKnowledgePage() {
  $("#knowledgeComfortButtons").innerHTML = comfortOptions
    .map((item) => `<button type="button" data-comfort="${item.id}">${item.label}</button>`)
    .join("");
  $("#knowledgeList").innerHTML = knowledgeCards
    .map(
      (card) => `
        <article class="knowledge-card">
          <p class="article-tag">${card.tag}</p>
          <h3>${card.title}</h3>
          <p>${card.summary}</p>
          <ul>${card.points.map((point) => `<li>${point}</li>`).join("")}</ul>
          <a class="source-link" href="${card.url}" target="_blank" rel="noopener noreferrer">阅读原文 · ${card.source}</a>
        </article>
      `,
    )
    .join("");
}

function renderKnowledgePeek(stats) {
  let card = knowledgeCards[1];
  if (stats.daysUntilNext !== null && stats.daysUntilNext >= 0 && stats.daysUntilNext <= 5) card = knowledgeCards[0];
  if (stats.last && !stats.last.endDate) card = knowledgeCards[3];
  $("#knowledgeTitle").textContent = card.title;
}

function setView(view) {
  activeView = view;
  $$(".view").forEach((el) => el.classList.toggle("active", el.id === `view-${view}`));
  $$(".bottom-nav button").forEach((el) => el.classList.toggle("active", el.dataset.view === view));
}

function recordStart(date = todayISO()) {
  const existing = state.periods.find((item) => item.startDate === date);
  if (existing) {
    toast("这天已经记录过开始了");
    return;
  }
  state.periods.push({ id: uid(), startDate: date, endDate: "", flow: "", pain: "", mood: "", notes: "" });
  saveState();
  render();
  toast(`已记录：${formatDate(date)} 来了`);
}

function recordEnd(date = todayISO()) {
  const openPeriod = sortPeriods().find((item) => !item.endDate);
  if (!openPeriod) {
    toast("还没有未结束的记录，可以用补录新增");
    return;
  }
  if (dayDiff(openPeriod.startDate, date) < 0) {
    toast("结束日期不能早于开始日期");
    return;
  }
  openPeriod.endDate = date;
  saveState();
  render();
  toast(`已记录：这次 ${inclusiveDays(openPeriod.startDate, date)} 天`);
}

function openModal(title, html) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = html;
  $("#modal").classList.add("open");
  $("#modal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  $("#modal").classList.remove("open");
  $("#modal").setAttribute("aria-hidden", "true");
  $("#modalBody").innerHTML = "";
}

function openRecordForm(record = null) {
  const item = record || { id: "", startDate: todayISO(), endDate: "", flow: "", pain: "", mood: "", notes: "" };
  openModal(
    record ? "编辑记录" : "补录",
    `
      <div class="form-grid" id="recordForm">
        <input type="hidden" name="id" value="${item.id}" />
        <label>开始日期
          <input type="date" name="startDate" value="${item.startDate}" required />
        </label>
        <label>结束日期
          <input type="date" name="endDate" value="${item.endDate || ""}" />
        </label>
        <button class="main inline-save" type="button" data-close-modal data-save-form="recordForm">${record ? "保存修改" : "保存补录"}</button>
        <div class="option-row">
          <label>流量
            <select name="flow">
              ${optionHTML(["", "少", "中", "多"], item.flow)}
            </select>
          </label>
          <label>疼痛
            <select name="pain">
              ${optionHTML(["", "无", "轻微", "明显", "严重"], item.pain)}
            </select>
          </label>
        </div>
        <label>情绪
          <select name="mood">
            ${optionHTML(["", "平稳", "烦躁", "低落", "焦虑", "易怒"], item.mood)}
          </select>
        </label>
        <label>备注
          <textarea name="notes" placeholder="可不填。比如痛得厉害、量突然很多、吃了药。">${escapeHTML(item.notes || "")}</textarea>
        </label>
        <div class="modal-actions">
          <button type="button" data-close-modal>取消</button>
        </div>
      </div>
    `,
  );
}

function optionHTML(options, current) {
  return options
    .map((value) => `<option value="${value}" ${value === current ? "selected" : ""}>${value || "不填"}</option>`)
    .join("");
}

function saveRecordFromForm(form) {
  try {
    const data = {
      id: form.querySelector('[name="id"]')?.value || "",
      startDate: form.querySelector('[name="startDate"]')?.value || "",
      endDate: form.querySelector('[name="endDate"]')?.value || "",
      flow: form.querySelector('[name="flow"]')?.value || "",
      pain: form.querySelector('[name="pain"]')?.value || "",
      mood: form.querySelector('[name="mood"]')?.value || "",
      notes: form.querySelector('[name="notes"]')?.value || "",
    };
    if (!data.startDate) {
      toast("请选择开始日期");
      return;
    }
  if (data.endDate && dayDiff(data.startDate, data.endDate) < 0) {
    toast("结束日期不能早于开始日期");
    return;
  }

  if (data.id) {
    const target = state.periods.find((item) => item.id === data.id);
    Object.assign(target, data);
  } else {
    state.periods.push({ ...data, id: uid() });
  }

  saveState();
  closeModal();
  render();
  toast("已保存");
  } catch {
    toast("保存失败，请再试一次");
  }
}

function openOptionalLog() {
  openModal(
    "顺手记一下",
    `
      <div class="form-grid" id="dailyLogForm">
        <label>日期
          <input type="date" name="date" value="${todayISO()}" required />
        </label>
        <div class="option-row">
          <label>情绪
            <select name="mood">${optionHTML(["", "平稳", "烦躁", "低落", "焦虑", "易怒"], "")}</select>
          </label>
          <label>身体
            <select name="body">${optionHTML(["", "腹胀", "腰酸", "头痛", "乏力", "睡不好", "乳房胀痛"], "")}</select>
          </label>
        </div>
        <label>备注
          <textarea name="notes" placeholder="可不填。"></textarea>
        </label>
        <div class="modal-actions">
          <button type="button" data-close-modal>取消</button>
          <button class="main" type="button" data-close-modal data-save-form="dailyLogForm">保存</button>
        </div>
      </div>
    `,
  );
}

function saveDailyLog(form) {
  const data = {
    date: form.querySelector('[name="date"]')?.value || todayISO(),
    mood: form.querySelector('[name="mood"]')?.value || "",
    body: form.querySelector('[name="body"]')?.value || "",
    notes: form.querySelector('[name="notes"]')?.value || "",
  };
  state.dailyLogs = state.dailyLogs.filter((item) => item.date !== data.date);
  state.dailyLogs.push({ ...data, id: uid() });
  saveState();
  closeModal();
  toast("今天的小记录已保存");
}

function openComfort(id) {
  const item = comfortOptions.find((option) => option.id === id);
  if (!item) return;
  openModal(
    item.title,
    `
      <div class="knowledge-card">
        <p>先不用急着证明自己没事。你现在只需要做一件小事。</p>
        <ul>${item.lines.map((line) => `<li>${line}</li>`).join("")}</ul>
      </div>
      <div class="modal-actions">
        <button type="button" data-close-modal>知道了</button>
        <button class="main" type="button" id="logMoodFromComfort">记一下</button>
      </div>
    `,
  );
  $("#logMoodFromComfort").addEventListener("click", () => {
    closeModal();
    openOptionalLog();
  });
}

function openKnowledgeList(single = false) {
  const cards = single ? [knowledgeCards.find((card) => card.title === $("#knowledgeTitle").textContent) || knowledgeCards[0]] : knowledgeCards;
  openModal(
    single ? "今天的小知识" : "照顾自己 & 小知识",
    `<div class="knowledge-list">
      ${cards
        .map(
          (card) => `
            <article class="knowledge-card">
              <p class="article-tag">${card.tag}</p>
              <h3>${card.title}</h3>
              <p>${card.summary}</p>
              <ul>${card.points.map((point) => `<li>${point}</li>`).join("")}</ul>
              <a class="source-link" href="${card.url}" target="_blank" rel="noopener noreferrer">阅读原文 · ${card.source}</a>
            </article>
          `,
        )
        .join("")}
      <p class="privacy-note">这些内容只用于记录和自我照顾，不能替代医生诊断。严重疼痛、异常出血或强烈绝望感，请及时寻求专业帮助。</p>
    </div>`,
  );
}

function openMoreMenu() {
  openModal(
    "更多",
    `
      <div class="settings-list compact-settings">
        <button id="moreExportData" type="button">
          <span>导出备份</span>
          <small>保存 JSON 内容</small>
        </button>
        <button id="moreImportData" type="button">
          <span>导入备份</span>
          <small>从 JSON 恢复</small>
        </button>
        <button id="moreResetData" type="button">
          <span>清空本机数据</span>
          <small>需要确认</small>
        </button>
      </div>
      <p class="privacy-note">数据默认只保存在当前浏览器。换手机、清理浏览器数据或卸载网页 App 后，记录可能丢失。</p>
    `,
  );
  $("#moreExportData").addEventListener("click", exportData);
  $("#moreImportData").addEventListener("click", importData);
  $("#moreResetData").addEventListener("click", confirmReset);
}

function exportData() {
  const content = JSON.stringify(state, null, 2);
  openModal(
    "导出备份",
    `
      <label>复制下面内容保存起来
        <textarea readonly>${escapeHTML(content)}</textarea>
      </label>
      <div class="modal-actions">
        <button type="button" data-close-modal>关闭</button>
        <button class="main" type="button" id="copyExport">复制</button>
      </div>
    `,
  );
  $("#copyExport").addEventListener("click", async () => {
    await navigator.clipboard?.writeText(content);
    toast("已复制备份内容");
  });
}

function importData() {
  openModal(
    "导入备份",
    `
      <div class="form-grid" id="importForm">
        <label>粘贴之前导出的 JSON
          <textarea name="json" required></textarea>
        </label>
        <div class="modal-actions">
          <button type="button" data-close-modal>取消</button>
          <button class="main" type="button" data-close-modal data-save-form="importForm">导入</button>
        </div>
      </div>
    `,
  );
}

function saveImport(form) {
  try {
    const parsed = JSON.parse(form.querySelector('[name="json"]')?.value || "");
    if (!Array.isArray(parsed.periods)) throw new Error("bad format");
    state = {
      periods: parsed.periods,
      dailyLogs: Array.isArray(parsed.dailyLogs) ? parsed.dailyLogs : [],
    };
    saveState();
    closeModal();
    render();
    toast("已导入");
  } catch {
    toast("备份格式不对");
  }
}

function confirmReset() {
  openModal(
    "清空本机数据",
    `
      <div class="form-box">
        <p>这会清空当前浏览器里的记录。已经导出的备份不受影响。</p>
      </div>
      <div class="modal-actions">
        <button type="button" data-close-modal>取消</button>
        <button class="main" type="button" id="confirmReset">确认清空</button>
      </div>
    `,
  );
  $("#confirmReset").addEventListener("click", () => {
    state = structuredClone(defaultState);
    saveState();
    closeModal();
    render();
    toast("已清空");
  });
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function bindEvents() {
  $("#startToday").addEventListener("click", () => recordStart());
  $("#endToday").addEventListener("click", () => recordEnd());
  $("#openBackfill").addEventListener("click", () => openRecordForm());
  $("#addRecord").addEventListener("click", () => openRecordForm());
  $("#openOptionalLog").addEventListener("click", openOptionalLog);
  $("#openKnowledge").addEventListener("click", () => openKnowledgeList(true));
  $("#openMore").addEventListener("click", openMoreMenu);

  $$(".bottom-nav button").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  const handleModalAction = (event) => {
    const close = event.target.closest("[data-close-modal]");
    if (close) {
      const saveFormId = close.getAttribute("data-save-form");
      if (saveFormId) {
        event.preventDefault();
        const form = document.getElementById(saveFormId);
        if (form?.id === "recordForm") saveRecordFromForm(form);
        if (form?.id === "dailyLogForm") saveDailyLog(form);
        if (form?.id === "importForm") saveImport(form);
        if (!form) toast("没有找到要保存的表单");
      } else {
        closeModal();
      }
      return;
    }
  };

  document.addEventListener("pointerdown", handleModalAction, true);

  document.addEventListener("click", (event) => {
    handleModalAction(event);

    const comfort = event.target.closest("[data-comfort]");
    if (comfort) openComfort(comfort.dataset.comfort);

    const edit = event.target.closest("[data-edit]");
    if (edit) openRecordForm(state.periods.find((item) => item.id === edit.dataset.edit));

    const del = event.target.closest("[data-delete]");
    if (del) {
      state.periods = state.periods.filter((item) => item.id !== del.dataset.delete);
      saveState();
      render();
      toast("已删除");
    }
  });

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id === "recordForm") saveRecordFromForm(event.target);
    if (event.target.id === "dailyLogForm") saveDailyLog(event.target);
    if (event.target.id === "importForm") saveImport(event.target);
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

bindEvents();
render();
