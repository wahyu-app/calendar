"use strict";

const monthNames = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const shortMonths = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const categories = {
  all: { label: "Semua" },
  national: { label: "Libur Nasional", icon: "calendar-check" },
  collective: { label: "Cuti Bersama", icon: "calendar-plus" },
};

// Lampiran SKB 3 Menteri tentang Hari Libur Nasional dan Cuti Bersama Tahun 2026.
const holidays = new Map([
  ["2026-01-01", { name: "Tahun Baru 2026 Masehi", category: "national" }],
  ["2026-01-16", { name: "Isra Mikraj Nabi Muhammad SAW", category: "national" }],
  ["2026-02-16", { name: "Tahun Baru Imlek 2577 Kongzili", category: "collective" }],
  ["2026-02-17", { name: "Tahun Baru Imlek 2577 Kongzili", category: "national" }],
  ["2026-03-18", { name: "Hari Suci Nyepi (Tahun Baru Saka 1948)", category: "collective" }],
  ["2026-03-19", { name: "Hari Suci Nyepi (Tahun Baru Saka 1948)", category: "national" }],
  ["2026-03-20", { name: "Idul Fitri 1447 Hijriah", category: "collective" }],
  ["2026-03-21", { name: "Idul Fitri 1447 Hijriah", category: "national" }],
  ["2026-03-22", { name: "Idul Fitri 1447 Hijriah", category: "national" }],
  ["2026-03-23", { name: "Idul Fitri 1447 Hijriah", category: "collective" }],
  ["2026-03-24", { name: "Idul Fitri 1447 Hijriah", category: "collective" }],
  ["2026-04-03", { name: "Wafat Yesus Kristus", category: "national" }],
  ["2026-04-05", { name: "Kebangkitan Yesus Kristus (Paskah)", category: "national" }],
  ["2026-05-01", { name: "Hari Buruh Internasional", category: "national" }],
  ["2026-05-14", { name: "Kenaikan Yesus Kristus", category: "national" }],
  ["2026-05-15", { name: "Kenaikan Yesus Kristus", category: "collective" }],
  ["2026-05-27", { name: "Idul Adha 1447 Hijriah", category: "national" }],
  ["2026-05-28", { name: "Idul Adha 1447 Hijriah", category: "collective" }],
  ["2026-05-31", { name: "Hari Raya Waisak 2570 BE", category: "national" }],
  ["2026-06-01", { name: "Hari Lahir Pancasila", category: "national" }],
  ["2026-06-16", { name: "1 Muharam Tahun Baru Islam 1448 Hijriah", category: "national" }],
  ["2026-08-17", { name: "Hari Kemerdekaan Republik Indonesia", category: "national" }],
  ["2026-08-25", { name: "Maulid Nabi Muhammad SAW", category: "national" }],
  ["2026-12-24", { name: "Kelahiran Yesus Kristus", category: "collective" }],
  ["2026-12-25", { name: "Kelahiran Yesus Kristus", category: "national" }],
]);

const state = {
  year: 2026,
  month: 4,
  selected: "2026-05-14",
  category: "all",
  useExampleDate: true,
};

const workspace = document.querySelector("#workspace");
const calendarPage = document.querySelector("#calendar-page");
const listPage = document.querySelector("#list-page");
const calendarTitle = document.querySelector("#calendar-title");
const listTitle = document.querySelector("#list-title");
const dateGrid = document.querySelector("#date-grid");
const searchInput = document.querySelector("#holiday-search");
const searchShortcut = document.querySelector("#search-shortcut");
const clearSearch = document.querySelector(".clear-search");
const agendaResults = document.querySelector("#agenda-results");
const agendaEmpty = document.querySelector("#agenda-empty");
const agendaCount = document.querySelector("#agenda-count");
const listResults = document.querySelector("#list-results");
const listCount = document.querySelector("#list-count");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyDescription = document.querySelector("#empty-description");
const resetSearch = document.querySelector(".reset-search");
const monthDialog = document.querySelector("#month-dialog");
const monthOptions = document.querySelector("#month-options");
const pickerYearLabel = document.querySelector("#picker-year");
const detailDialog = document.querySelector("#detail-dialog");
const longDate = new Intl.DateTimeFormat("id-ID", { dateStyle: "full" });

let pickerYear = state.year;
let focusSearchOnRouteChange = false;

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function makeDate(year, month, day) {
  const date = new Date(0);
  date.setFullYear(year, month, day);
  date.setHours(12, 0, 0, 0);
  return date;
}

function dateKey(date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayKey() {
  // The initial scene mirrors the selected and outlined dates on the Pencil canvas.
  return state.useExampleDate ? "2026-05-13" : dateKey(new Date());
}

function renderDates() {
  const first = makeDate(state.year, state.month, 1);
  const offset = (first.getDay() + 6) % 7;
  const lastDay = makeDate(state.year, state.month + 1, 0).getDate();
  const cellCount = Math.ceil((offset + lastDay) / 7) * 7;
  const today = todayKey();

  dateGrid.innerHTML = Array.from({ length: cellCount }, (_, index) => {
    const date = makeDate(state.year, state.month, index - offset + 1);
    const key = dateKey(date);
    const isInside = date.getMonth() === state.month;
    const holiday = isInside ? holidays.get(key) : undefined;
    const isToday = key === today;
    const label = holiday
      ? `${longDate.format(date)}, ${holiday.name}, ${categories[holiday.category].label}`
      : longDate.format(date);
    const classes = [
      "date-button",
      isInside ? "" : "outside",
      date.getDay() === 0 ? "sunday" : "",
      holiday?.category ?? "",
      isToday ? "is-today" : "",
    ].filter(Boolean).join(" ");

    return `<button type="button" class="${classes}" data-date="${key}" aria-label="${label}"
      aria-pressed="${key === state.selected}"${isToday ? ' aria-current="date"' : ""}>
      <span class="date-number">${date.getDate()}</span>
      ${holiday ? '<span class="date-dot" aria-hidden="true"></span>' : ""}
    </button>`;
  }).join("");
}

function renderCategoryFilters() {
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.category === state.category));
  });
}

function monthHolidays() {
  const prefix = dateKey(makeDate(state.year, state.month, 1)).slice(0, 7);
  return [...holidays].filter(([key, holiday]) => key.startsWith(prefix) &&
    (state.category === "all" || holiday.category === state.category));
}

function holidayCard(key, holiday, { selected = false, preview = true } = {}) {
  const [, month, day] = key.split("-");
  const shortDate = `${day} ${shortMonths[Number(month) - 1]}`;
  const category = categories[holiday.category];

  return `<li${preview ? "" : ' class="desktop-holiday"'}>
    <button type="button" class="holiday-card ${holiday.category}${selected ? " is-selected" : ""}"
      data-holiday="${key}" aria-haspopup="dialog" aria-controls="detail-dialog">
      <span class="holiday-icon">${icon(category.icon)}</span>
      <span class="holiday-info">
        <span class="holiday-name">${holiday.name}</span>
        <span class="holiday-category">${category.label}</span>
      </span>
      <time class="date-badge" datetime="${key}">${shortDate}</time>
    </button>
  </li>`;
}

function renderAgenda() {
  const entries = monthHolidays();
  const selectedIndex = entries.findIndex(([key]) => key === state.selected);

  agendaResults.innerHTML = entries.map(([key, holiday], index) =>
    holidayCard(key, holiday, {
      selected: key === state.selected,
      preview: index < 2 || index === Math.max(2, selectedIndex),
    })
  ).join("");

  agendaCount.textContent = `${entries.length} hari`;
  agendaResults.hidden = entries.length === 0;
  agendaEmpty.hidden = entries.length > 0;
  agendaEmpty.textContent = state.year === 2026
    ? "Tidak ada libur untuk kategori ini di bulan yang dipilih."
    : `Data libur tahun ${state.year} belum tersedia.`;
}

function searchText(value) {
  return value.toLocaleLowerCase("id-ID").replace(/\s+/g, " ").trim();
}

function renderList() {
  const query = searchText(searchInput.value);
  const entries = monthHolidays().filter(([key, holiday]) => {
    const [, month, day] = key.split("-");
    const searchable = searchText(`${holiday.name} ${categories[holiday.category].label} ${Number(day)} ${monthNames[Number(month) - 1]}`);
    return query.split(" ").every((word) => searchable.includes(word));
  });

  clearSearch.hidden = searchInput.value === "";
  listCount.textContent = `${entries.length} hari`;
  listResults.innerHTML = entries.map(([key, holiday]) => holidayCard(key, holiday)).join("");
  listResults.hidden = entries.length === 0;
  emptyState.hidden = entries.length > 0;
  emptyTitle.textContent = state.year === 2026 ? "Tidak Ada Hasil" : "Data Libur Belum Tersedia";
  emptyDescription.textContent = state.year === 2026
    ? query ? "Coba kata kunci atau bulan lain." : "Coba kategori atau bulan lain."
    : "Data hari libur tersedia untuk tahun 2026.";
  resetSearch.hidden = searchInput.value === "";
}

function renderPeriod() {
  document.querySelectorAll("[data-period]").forEach((label) => {
    label.textContent = `${monthNames[state.month]} ${state.year}`;
  });
  renderDates();
  renderAgenda();
  renderList();
}

function setPeriod(year, month, selected = null) {
  state.year = year;
  state.month = month;
  state.selected = selected;
  if (year !== 2026 || month !== 4) state.useExampleDate = false;
  renderPeriod();
}

function renderRoute(focus = false) {
  const inList = location.hash === "#daftar-libur";
  calendarPage.hidden = inList;
  listPage.hidden = !inList;
  document.querySelectorAll(".bottom-nav a").forEach((link) => {
    const active = link.hash === (inList ? "#daftar-libur" : "#kalender");
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (focus) {
    workspace.scrollTop = 0;
    const target = inList ? (focusSearchOnRouteChange ? searchInput : listTitle) : calendarTitle;
    target.focus({ preventScroll: true });
  }
  focusSearchOnRouteChange = false;
}

function renderMonthPicker() {
  pickerYearLabel.textContent = pickerYear;
  monthOptions.innerHTML = shortMonths.map((month, index) =>
    `<button type="button" data-pick-month="${index}" aria-label="${monthNames[index]}"
      aria-pressed="${pickerYear === state.year && index === state.month}">${month}</button>`
  ).join("");
}

function showDetails(key) {
  const holiday = holidays.get(key);
  const info = categories[holiday.category];
  const [year, month, day] = key.split("-").map(Number);
  const date = document.querySelector("#detail-date");

  document.querySelector("#detail-event").className = `detail-event ${holiday.category}`;
  document.querySelector("#detail-icon").innerHTML = icon(info.icon);
  document.querySelector("#detail-name").textContent = holiday.name;
  document.querySelector("#detail-category").textContent = info.label;
  date.dateTime = key;
  date.textContent = longDate.format(makeDate(year, month - 1, day));
  detailDialog.showModal();
}

document.querySelectorAll("[data-category-filter]").forEach((group) => {
  group.innerHTML = Object.entries(categories).map(([key, category]) =>
    `<button type="button" data-category="${key}" aria-pressed="false">${category.label}</button>`
  ).join("");

  group.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    const selectedHoliday = holidays.get(state.selected);
    if (selectedHoliday && state.category !== "all" && selectedHoliday.category !== state.category) {
      const selectedDay = Number(state.selected.slice(-2));
      const candidates = monthHolidays().map(([key]) => key);
      const distance = (key) => Math.abs(Number(key.slice(-2)) - selectedDay);
      candidates.sort((first, second) => distance(first) - distance(second));
      state.selected = candidates[0] ?? state.selected;
      renderDates();
    }
    renderCategoryFilters();
    renderAgenda();
    renderList();
  });
});

document.querySelectorAll("[data-month-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const next = makeDate(state.year, state.month + Number(button.dataset.monthStep), 1);
    setPeriod(next.getFullYear(), next.getMonth());
  });
});

document.querySelector("#today-button").addEventListener("click", () => {
  const today = new Date();
  state.useExampleDate = false;
  setPeriod(today.getFullYear(), today.getMonth(), dateKey(today));
});

dateGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  const key = button.dataset.date;
  const [year, month] = key.split("-").map(Number);
  setPeriod(year, month - 1, key);
  dateGrid.querySelector(`[data-date="${key}"]`).focus({ preventScroll: true });
});

for (const list of [agendaResults, listResults]) {
  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-holiday]");
    if (button) showDetails(button.dataset.holiday);
  });
}

document.querySelectorAll("[data-month-trigger]").forEach((button) => {
  button.addEventListener("click", () => {
    pickerYear = state.year;
    renderMonthPicker();
    monthDialog.showModal();
  });
});

monthDialog.querySelectorAll("[data-year-step]").forEach((button) => {
  button.addEventListener("click", () => {
    pickerYear += Number(button.dataset.yearStep);
    renderMonthPicker();
  });
});

monthOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pick-month]");
  if (!button) return;
  const month = Number(button.dataset.pickMonth);
  if (pickerYear !== state.year || month !== state.month) setPeriod(pickerYear, month);
  monthDialog.close();
});

for (const dialog of [monthDialog, detailDialog]) {
  dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());

  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", (event) => {
    pressedBackdrop = event.target === dialog;
  });
  dialog.addEventListener("click", (event) => {
    if (pressedBackdrop && event.target === dialog) dialog.close();
    pressedBackdrop = false;
  });
}

searchInput.addEventListener("input", renderList);

document.querySelectorAll("[data-clear-search]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = "";
    searchInput.focus();
    renderList();
  });
});

searchShortcut.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  focusSearchOnRouteChange = true;
});

window.addEventListener("hashchange", () => renderRoute(true));

renderCategoryFilters();
renderPeriod();
renderRoute();
