// Ma'lumotlarni brauzerda saqlash uchun kalit
const STORAGE_KEY = "demo-05_Komiljon_OilaJadval";

// Birinchi marta ochilganda ko'rinadigan namunaviy yozuvlar
const DEFAULT_SCHEDULES = [
  { id: "sample-1", day: "Dushanba", person: "Azizbek", task: "Matematika darsi (maktab)", time: "08:30" },
  { id: "sample-2", day: "Dushanba", person: "Malika", task: "Ingliz tili to‘garagi", time: "14:00" },
  { id: "sample-3", day: "Dushanba", person: "Ona", task: "Bozordan meva-sabzavot xaridi", time: "17:30" },
  { id: "sample-4", day: "Dushanba", person: "Dada", task: "Mashinani ustaxonadan olish", time: "19:00" },
  { id: "sample-5", day: "Seshanba", person: "Azizbek", task: "Shaxmat to‘garagi", time: "15:30" },
  { id: "sample-6", day: "Shanba", person: "Oila", task: "Katta haftalik bozor xaridi", time: "10:00" }
];

// Sahifadagi kerakli HTML elementlar
const dayTabs = document.getElementById("day-tabs");
const dayButtons = document.querySelectorAll(".day-btn");
const scheduleForm = document.getElementById("schedule-form");
const daySelect = document.getElementById("day");
const personInput = document.getElementById("person");
const taskInput = document.getElementById("task");
const timeInput = document.getElementById("time");
const formError = document.getElementById("form-error");
const scheduleHeading = document.getElementById("schedule-heading");
const taskCount = document.getElementById("task-count");
const taskList = document.getElementById("task-list");

// Joriy tanlangan kun va barcha yozuvlar ro'yxati
let selectedDay = "Dushanba";
let schedules = loadSchedules();

// Yozuv to'g'ri tuzilganini tekshirish
function isValidScheduleItem(item) {
  return (
    item &&
    typeof item === "object" &&
    typeof item.id === "string" &&
    typeof item.day === "string" &&
    typeof item.person === "string" &&
    typeof item.task === "string" &&
    /^\d{2}:\d{2}$/.test(item.time)
  );
}

// 1. localStorage'dan ma'lumotlarni xavfsiz o'qish
function loadSchedules() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);

    // Saqlash joyi hali bo'sh bo'lsa, namunaviy jadvalni qaytaramiz
    if (rawData === null || rawData.trim() === "") {
      return DEFAULT_SCHEDULES.slice();
    }

    const parsed = JSON.parse(rawData);
    if (!Array.isArray(parsed)) {
      return DEFAULT_SCHEDULES.slice();
    }

    return parsed.filter(isValidScheduleItem);
  } catch (error) {
    console.error("Saqlangan ma'lumotni o'qishda xatolik:", error);
    return DEFAULT_SCHEDULES.slice();
  }
}

// 2. Jadvalni localStorage'ga saqlash
function saveSchedules(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Jadvalni saqlashda xatolik:", error);
    showFormError("Brauzer xotirasiga saqlab bo‘lmadi.");
  }
}

// Har bir yangi yozuv uchun takrorlanmas id yaratish
function createId() {
  return Date.now().toString() + "-" + Math.random().toString(36).slice(2, 7);
}

// Xato xabarini ko'rsatish yoki yashirish
function showFormError(message) {
  formError.textContent = message;
  formError.classList.remove("hidden");
}

function clearFormError() {
  formError.textContent = "";
  formError.classList.add("hidden");
}

// 3. Forma maydonlarini saqlashdan oldin tekshirish
function validateForm(day, person, task, time) {
  if (!day) {
    return "Iltimos, hafta kunini tanlang.";
  }
  if (person === "") {
    return "Iltimos, «Kim uchun» maydonini to‘ldiring.";
  }
  if (task === "") {
    return "Iltimos, «Ish nomi» maydonini to‘ldiring.";
  }
  if (!/^\d{2}:\d{2}$/.test(time)) {
    return "Iltimos, vaqtni HH:mm ko‘rinishida kiriting.";
  }
  return "";
}

// Oila a'zosi belgisiga mos rang tanlash
function getPersonBadgeClass(person) {
  const name = person.toLowerCase();
  if (name.includes("aziz")) return "bg-sky-100 text-sky-800";
  if (name.includes("malika")) return "bg-emerald-100 text-emerald-800";
  if (name.includes("ona")) return "bg-amber-100 text-amber-800";
  if (name.includes("dada")) return "bg-purple-100 text-purple-800";
  return "bg-indigo-100 text-indigo-800";
}

// 4. Hafta kuni tugmalari ko'rinishini yangilash
function updateDayButtons() {
  dayButtons.forEach(function (button) {
    const isActive = button.dataset.day === selectedDay;
    if (isActive) {
      button.className = "day-btn active px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white shadow-sm";
    } else {
      button.className = "day-btn px-4 py-2 rounded-xl text-sm font-medium bg-white text-slate-700 border border-slate-200 hover:bg-indigo-50";
    }
  });
}

// Bitta ish kartochkasini xavfsiz (textContent bilan) yaratish
function createTaskCard(item) {
  const li = document.createElement("li");
  li.className = "task-card bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-5 shadow-sm flex items-center gap-3 sm:gap-6";

  const timeEl = document.createElement("time");
  timeEl.setAttribute("datetime", item.time);
  timeEl.className = "text-xl sm:text-3xl font-bold text-indigo-600 tabular-nums w-16 sm:w-24 shrink-0";
  timeEl.textContent = item.time;

  const infoBox = document.createElement("div");
  infoBox.className = "border-l border-slate-200 pl-3 sm:pl-5 flex-1 min-w-0";

  const personBadge = document.createElement("span");
  personBadge.className = "inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-1 " + getPersonBadgeClass(item.person);
  personBadge.textContent = item.person;

  const titleEl = document.createElement("h3");
  titleEl.className = "text-sm sm:text-lg font-semibold text-slate-900 break-words";
  titleEl.textContent = item.task;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "text-xs sm:text-sm font-medium text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-2.5 sm:px-3 py-1.5 rounded-xl transition shrink-0 cursor-pointer";
  deleteBtn.textContent = "O‘chirish";
  deleteBtn.setAttribute("aria-label", item.task + " ishini o‘chirish");
  deleteBtn.addEventListener("click", function () {
    deleteSchedule(item.id);
  });

  infoBox.appendChild(personBadge);
  infoBox.appendChild(titleEl);
  li.appendChild(timeEl);
  li.appendChild(infoBox);
  li.appendChild(deleteBtn);

  return li;
}

// 5. Tanlangan kun bo'yicha saralash, vaqt bo'yicha tartiblash va ekranga chiqarish
function renderSchedule() {
  updateDayButtons();

  // Tanlangan kun ishlarini ajratib, vaqt bo'yicha kichikdan kattaga tartiblaymiz
  const dayTasks = schedules
    .filter(function (item) {
      return item.day === selectedDay;
    })
    .sort(function (a, b) {
      if (a.time < b.time) return -1;
      if (a.time > b.time) return 1;
      return 0;
    });

  scheduleHeading.textContent = selectedDay + " kungi ishlar";
  taskCount.textContent = dayTasks.length + " ta ish";
  taskList.replaceChildren();

  if (dayTasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500";
    emptyItem.textContent = selectedDay + " kuni uchun hozircha reja qo‘shilmagan.";
    taskList.appendChild(emptyItem);
    return;
  }

  dayTasks.forEach(function (item) {
    taskList.appendChild(createTaskCard(item));
  });
}

// 6. Yozuvni id bo'yicha o'chirish
function deleteSchedule(id) {
  schedules = schedules.filter(function (item) {
    return item.id !== id;
  });
  saveSchedules(schedules);
  renderSchedule();
}

// 7. Forma yuborilganda yangi ish qo'shish
scheduleForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const day = daySelect.value.trim();
  const person = personInput.value.trim();
  const task = taskInput.value.trim();
  const time = timeInput.value.trim();

  const errorMessage = validateForm(day, person, task, time);
  if (errorMessage !== "") {
    showFormError(errorMessage);
    return;
  }

  clearFormError();

  const newItem = {
    id: createId(),
    day: day,
    person: person,
    task: task,
    time: time
  };

  schedules.push(newItem);
  saveSchedules(schedules);

  // Yangi qo'shilgan ish darhol ko'rinishi uchun shu kunga o'tamiz
  selectedDay = day;
  renderSchedule();

  personInput.value = "";
  taskInput.value = "";
  personInput.focus();
});

// 8. Hafta kuni tugmasi bosilganda kunni almashtirish
dayTabs.addEventListener("click", function (event) {
  const clickedButton = event.target.closest(".day-btn");
  if (!clickedButton) return;

  selectedDay = clickedButton.dataset.day;
  daySelect.value = selectedDay;
  renderSchedule();
});

// Sahifa ochilganda dastlabki jadvalni chizamiz
renderSchedule();
