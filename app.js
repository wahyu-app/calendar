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

const holidaySources = new Map([
  [2026, "https://data-jdih.menpan.go.id/dokumen/2025skbmenpanrb005.pdf"],
  [2027, "https://data-jdih.menpan.go.id/dokumen/2026skb002.pdf"],
]);
const holidayYears = new Intl.ListFormat("id-ID").format(Array.from(holidaySources.keys(), String));

// Lampiran SKB 3 Menteri tentang Hari Libur Nasional dan Cuti Bersama Tahun 2026 dan 2027.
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
  ["2027-01-01", { name: "Tahun Baru 2027 Masehi", category: "national" }],
  ["2027-01-05", { name: "Isra Mikraj Nabi Muhammad SAW 1448 Hijriah", category: "national" }],
  ["2027-02-05", { name: "Tahun Baru Imlek 2578 Kongzili", category: "collective" }],
  ["2027-02-06", { name: "Tahun Baru Imlek 2578 Kongzili", category: "national" }],
  ["2027-03-08", { name: "Hari Suci Nyepi (Tahun Baru Saka 1949)", category: "national" }],
  ["2027-03-09", { name: "Idul Fitri 1448 Hijriah", category: "collective" }],
  ["2027-03-10", { name: "Idul Fitri 1448 Hijriah", category: "national" }],
  ["2027-03-11", { name: "Idul Fitri 1448 Hijriah", category: "national" }],
  ["2027-03-12", { name: "Idul Fitri 1448 Hijriah", category: "collective" }],
  ["2027-03-15", { name: "Idul Fitri 1448 Hijriah", category: "collective" }],
  ["2027-03-25", { name: "Wafat Yesus Kristus", category: "collective" }],
  ["2027-03-26", { name: "Wafat Yesus Kristus", category: "national" }],
  ["2027-03-28", { name: "Kebangkitan Yesus Kristus (Paskah)", category: "national" }],
  ["2027-05-01", { name: "Hari Buruh Internasional", category: "national" }],
  ["2027-05-06", { name: "Kenaikan Yesus Kristus", category: "national" }],
  ["2027-05-17", { name: "Idul Adha 1448 Hijriah", category: "national" }],
  ["2027-05-18", { name: "Idul Adha 1448 Hijriah", category: "collective" }],
  ["2027-05-19", { name: "Hari Raya Waisak 2571 BE", category: "collective" }],
  ["2027-05-20", { name: "Hari Raya Waisak 2571 BE", category: "national" }],
  ["2027-06-01", { name: "Hari Lahir Pancasila", category: "national" }],
  ["2027-06-06", { name: "1 Muharam Tahun Baru Islam 1449 Hijriah", category: "national" }],
  ["2027-08-15", { name: "Maulid Nabi Muhammad SAW", category: "national" }],
  ["2027-08-17", { name: "Hari Kemerdekaan Republik Indonesia", category: "national" }],
  ["2027-12-24", { name: "Kelahiran Yesus Kristus", category: "collective" }],
  ["2027-12-25", { name: "Kelahiran Yesus Kristus", category: "national" }],
  ["2027-12-26", { name: "Isra Mikraj Nabi Muhammad SAW 1449 Hijriah", category: "national" }],
]);

const initialDate = new Date();
const state = {
  year: initialDate.getFullYear(),
  month: initialDate.getMonth(),
  selected: dateKey(initialDate),
  category: "all",
};

const workspace = document.querySelector("#workspace");
const calendarPage = document.querySelector("#calendar-page");
const listPage = document.querySelector("#list-page");
const calendarTitle = document.querySelector("#calendar-title");
const listTitle = document.querySelector("#list-title");
const dateGrid = document.querySelector("#date-grid");
const dateTooltip = document.querySelector("#date-tooltip");
const dateTooltipIcon = document.querySelector("#date-tooltip-icon");
const dateTooltipName = document.querySelector("#date-tooltip-name");
const dateTooltipCategory = document.querySelector("#date-tooltip-category");
const dateTooltipDate = document.querySelector("#date-tooltip-date");
const calendarLegend = document.querySelector(".legend");
const tooltipLegendGap = 8;
const searchInput = document.querySelector("#holiday-search");
const searchShortcut = document.querySelector("#search-shortcut");
const clearSearch = document.querySelector(".clear-search");
const agendaResults = document.querySelector("#agenda-results");
const agendaEmpty = document.querySelector("#agenda-empty");
const agendaCount = document.querySelector("#agenda-count");
const listPeriod = document.querySelector("#list-period");
const listResults = document.querySelector("#list-results");
const listCount = document.querySelector("#list-count");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyDescription = document.querySelector("#empty-description");
const resetSearch = document.querySelector(".reset-search");
const monthDialog = document.querySelector("#month-dialog");
const monthDialogTitle = document.querySelector("#month-dialog-title");
const monthOptions = document.querySelector("#month-options");
const pickerYearLabel = document.querySelector("#picker-year");
const detailDialog = document.querySelector("#detail-dialog");
const longDate = new Intl.DateTimeFormat("id-ID", { dateStyle: "full" });

let pickerYear = state.year;
let pickerFromList = false;
let listYear = null;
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

function renderDateButton(date, today, desktopOnly) {
  const key = dateKey(date);
  const weekday = date.getDay();
  const isInside = date.getMonth() === state.month;
  const holiday = isInside ? holidays.get(key) : undefined;
  const isToday = key === today;
  const label = holiday
    ? `${longDate.format(date)}, ${holiday.name}, ${categories[holiday.category].label}`
    : longDate.format(date);
  const classes = [
    "date-button",
    desktopOnly ? "desktop-date" : "",
    isInside ? "" : "outside",
    weekday === 0 ? "sunday" : "",
    weekday === 6 ? "saturday" : "",
    holiday?.category ?? "",
    isToday ? "is-today" : "",
  ].filter(Boolean).join(" ");

  return `<button type="button" class="${classes}" data-date="${key}" aria-label="${label}"
    aria-pressed="${key === state.selected}"${isToday ? ' aria-current="date"' : ""}>
    <span class="date-number">${date.getDate()}</span>
    <span class="date-dot" aria-hidden="true"></span>
  </button>`;
}

function renderDates() {
  dateTooltip.hidden = true;
  const { year, month } = state;
  const daysPerWeek = 7;
  const cellCount = 6 * daysPerWeek;
  const offset = makeDate(year, month, 1).getDay();
  const lastDay = makeDate(year, month + 1, 0).getDate();
  const mobileCellCount = Math.ceil((offset + lastDay) / daysPerWeek) * daysPerWeek;
  const today = dateKey(new Date());

  dateGrid.innerHTML = Array.from({ length: cellCount }, (_, index) =>
    renderDateButton(makeDate(year, month, index - offset + 1), today, index >= mobileCellCount)
  ).join("");
}

function positionDateTooltip() {
  if (dateTooltip.hidden) return;

  const selectedButton = dateGrid.querySelector('[aria-pressed="true"]');
  const marker = selectedButton.querySelector(".date-dot").getBoundingClientRect();
  const number = selectedButton.querySelector(".date-number").getBoundingClientRect();
  const grid = dateGrid.getBoundingClientRect();
  const panel = dateTooltip.offsetParent.getBoundingClientRect();
  const visible = workspace.getBoundingClientRect();
  const legendLine = calendarLegend.getBoundingClientRect().top;

  dateTooltip.style.maxWidth = `${grid.width}px`;
  const { width, height } = dateTooltip.getBoundingClientRect();
  const center = marker.left + marker.width / 2;
  const left = Math.min(Math.max(center - width / 2, grid.left), grid.right - width);
  const arrow = Math.min(Math.max(center - left, 16), width - 16);
  const below = marker.bottom + 9;
  const above = number.top - height - 9;
  const bottomLimit = Math.min(visible.bottom, legendLine - tooltipLegendGap);
  const opensAbove = below + height > bottomLimit;

  dateTooltip.style.left = `${left - panel.left}px`;
  dateTooltip.style.top = `${(opensAbove ? above : below) - panel.top}px`;
  dateTooltip.style.setProperty("--tooltip-arrow-x", `${arrow}px`);
  dateTooltip.classList.toggle("is-above", opensAbove);
}

function showDateTooltip(key) {
  const holiday = holidays.get(key);
  if (!holiday) return;

  const category = categories[holiday.category];
  const [, month, day] = key.split("-");
  dateTooltip.className = `date-tooltip ${holiday.category}`;
  dateTooltipIcon.innerHTML = icon(category.icon);
  dateTooltipName.textContent = holiday.name;
  dateTooltipCategory.textContent = category.label;
  dateTooltipDate.dateTime = key;
  dateTooltipDate.textContent = `${day} ${shortMonths[Number(month) - 1]}`;
  dateTooltip.hidden = false;
  positionDateTooltip();
}

function renderCategoryFilters() {
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.category === state.category));
  });
}

function holidaysForPeriod(year, month) {
  const yearPrefix = `${String(year).padStart(4, "0")}-`;
  const prefix = month === null ? yearPrefix : `${yearPrefix}${String(month + 1).padStart(2, "0")}-`;
  return [...holidays].filter(([key, holiday]) => key.startsWith(prefix) &&
    (state.category === "all" || holiday.category === state.category));
}

function holidayCard(key, holiday, { selected = false } = {}) {
  const [, month, day] = key.split("-");
  const shortDate = `${day} ${shortMonths[Number(month) - 1]}`;
  const category = categories[holiday.category];

  return `<li>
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
  const entries = holidaysForPeriod(state.year, state.month);

  agendaResults.innerHTML = entries.map(([key, holiday]) =>
    holidayCard(key, holiday, { selected: key === state.selected })
  ).join("");

  agendaCount.textContent = `${entries.length} hari`;
  agendaResults.hidden = entries.length === 0;
  agendaResults.scrollTop = 0;
  agendaEmpty.hidden = entries.length > 0;
  agendaEmpty.textContent = holidaySources.has(state.year)
    ? "Tidak ada libur untuk kategori ini di bulan yang dipilih."
    : `Data libur tahun ${state.year} belum tersedia.`;
}

function searchText(value) {
  return value.toLocaleLowerCase("id-ID").replace(/\s+/g, " ").trim();
}

function yearHolidayGroups(entries) {
  const monthCards = monthNames.map(() => []);
  const sortedEntries = [...entries].sort(([first], [second]) => first.localeCompare(second));
  for (const [key, holiday] of sortedEntries) {
    const [, month] = key.split("-");
    monthCards[Number(month) - 1].push(holidayCard(key, holiday));
  }

  return monthCards.map((cards, month) => cards.length ? `<li class="holiday-month">
    <h2 class="holiday-month-heading" id="holiday-month-${month}">${monthNames[month]}</h2>
    <ul class="holiday-month-results" aria-labelledby="holiday-month-${month}">${cards.join("")}</ul>
  </li>` : "").join("");
}

function renderList() {
  const query = searchText(searchInput.value);
  const words = query.split(" ");
  const year = listYear ?? state.year;
  const month = listYear === null && query === "" ? state.month : null;
  const period = month === null ? "tahun" : "bulan";
  const hasHolidayData = holidaySources.has(year);
  const entries = holidaysForPeriod(year, month).filter(([key, holiday]) => {
    const [, holidayMonth, day] = key.split("-");
    const searchable = searchText(`${holiday.name} ${categories[holiday.category].label} ${Number(day)} ${monthNames[Number(holidayMonth) - 1]}`);
    return words.every((word) => searchable.includes(word));
  });

  listPeriod.textContent = month === null ? `Tahun ${year}` : `${monthNames[month]} ${year}`;
  clearSearch.hidden = searchInput.value === "";
  listCount.textContent = `${entries.length} hari`;
  listResults.innerHTML = month === null ? yearHolidayGroups(entries)
    : entries.map(([key, holiday]) => holidayCard(key, holiday)).join("");
  listResults.hidden = entries.length === 0;
  listResults.scrollTop = 0;
  emptyState.hidden = entries.length > 0;
  emptyTitle.textContent = hasHolidayData ? "Tidak Ada Hasil" : "Data Libur Belum Tersedia";
  emptyDescription.textContent = hasHolidayData
    ? `Coba ${query ? "kata kunci" : "kategori"} atau ${period} lain.`
    : `Data hari libur tersedia untuk tahun ${holidayYears}.`;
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
  renderPeriod();
}

function renderRoute(focus = false) {
  dateTooltip.hidden = true;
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
  const yearly = pickerFromList && listYear !== null;
  pickerYearLabel.innerHTML = pickerFromList ? `<button class="year-option" type="button" data-pick-year
    aria-label="Tampilkan libur tahun ${pickerYear}" aria-pressed="${listYear === pickerYear}">${pickerYear}</button>`
    : String(pickerYear);
  monthOptions.innerHTML = shortMonths.map((month, index) =>
    `<button type="button" data-pick-month="${index}" aria-label="${monthNames[index]}"
      aria-pressed="${!yearly && pickerYear === state.year && index === state.month}">${month}</button>`
  ).join("");
}

function openDialog(dialog, event) {
  dialog.toggleAttribute("data-opened-with-pointer", event.detail > 0);
  dialog.showModal();
}

function showDetails(key, event) {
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
  document.querySelector("#detail-source").href = holidaySources.get(year);
  openDialog(detailDialog, event);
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
      const candidates = holidaysForPeriod(state.year, state.month).map(([key]) => key);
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
  setPeriod(today.getFullYear(), today.getMonth(), dateKey(today));
});

function focusDateButton(button, fromPointer) {
  if (fromPointer) {
    if (!button.hasAttribute("data-selected-with-pointer")) {
      button.setAttribute("data-selected-with-pointer", "");
      const restoreFocusOutline = () => {
        button.removeAttribute("data-selected-with-pointer");
        button.removeEventListener("blur", restoreFocusOutline);
        button.removeEventListener("keydown", restoreFocusOutline);
      };
      button.addEventListener("blur", restoreFocusOutline);
      button.addEventListener("keydown", restoreFocusOutline);
    }
  } else {
    button.removeAttribute("data-selected-with-pointer");
  }
  button.focus({ preventScroll: true });
}

dateGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  const key = button.dataset.date;
  const fromPointer = event.detail > 0;
  if (!dateTooltip.hidden && state.selected === key) {
    dateTooltip.hidden = true;
    focusDateButton(button, fromPointer);
    return;
  }

  const [year, month] = key.split("-").map(Number);
  setPeriod(year, month - 1, key);
  if (getComputedStyle(agendaResults).overflowY === "auto" && agendaResults.scrollHeight > agendaResults.clientHeight) {
    agendaResults.querySelector(".is-selected")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  focusDateButton(dateGrid.querySelector(`[data-date="${key}"]`), fromPointer);
  showDateTooltip(key);
});

document.addEventListener("click", (event) => {
  const path = event.composedPath();
  if (!path.includes(dateGrid) && !path.includes(dateTooltip)) dateTooltip.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") dateTooltip.hidden = true;
});

workspace.addEventListener("scroll", positionDateTooltip, { passive: true });
window.addEventListener("resize", positionDateTooltip);

for (const list of [agendaResults, listResults]) {
  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-holiday]");
    if (button) showDetails(button.dataset.holiday, event);
  });
}

document.querySelectorAll("[data-month-trigger]").forEach((button) => {
  button.addEventListener("click", (event) => {
    pickerFromList = listPage.contains(button);
    pickerYear = pickerFromList ? listYear ?? state.year : state.year;
    const title = pickerFromList ? "Pilih Periode" : "Pilih Bulan";
    monthDialogTitle.textContent = title;
    monthOptions.setAttribute("aria-label", title);
    renderMonthPicker();
    openDialog(monthDialog, event);
  });
});

monthDialog.querySelectorAll("[data-year-step]").forEach((button) => {
  button.addEventListener("click", () => {
    pickerYear += Number(button.dataset.yearStep);
    renderMonthPicker();
  });
});

monthDialog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pick-year], [data-pick-month]");
  if (!button) return;

  if (button.hasAttribute("data-pick-year")) {
    listYear = pickerYear;
    renderList();
  } else {
    const returnToMonth = pickerFromList && listYear !== null;
    if (returnToMonth) listYear = null;
    const month = Number(button.dataset.pickMonth);
    if (pickerYear !== state.year || month !== state.month) setPeriod(pickerYear, month);
    else if (returnToMonth) renderList();
  }
  monthDialog.close();
});

for (const dialog of [monthDialog, detailDialog]) {
  const closeButton = dialog.querySelector("[data-close-dialog]");
  const restoreFocusOutline = () => dialog.removeAttribute("data-opened-with-pointer");
  closeButton.addEventListener("click", () => dialog.close());
  closeButton.addEventListener("blur", restoreFocusOutline);
  closeButton.addEventListener("keydown", restoreFocusOutline);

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
