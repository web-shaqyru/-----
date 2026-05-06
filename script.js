/* =============================================================
   script.js — Wedding Invitation
   Language switching, music, countdown, RSVP
   ============================================================= */

const CONTENT = {
    ru: {
        pageTitle:        "Приглашение | Арман и Айгерім",
        openingKicker:    "Приглашение на свадьбу",
        openingTitle:     "Арман & Айгерім",
        openingText:      "Мы приглашаем вас разделить с нами этот особенный день.",
        openButton:       "Открыть приглашение",

        heroKicker:       "Мы женимся",
        heroNameOne:      "Арман",
        heroNameTwo:      "Айгерім",
        heroDateString:   "19 Июля 2026",

        introEyebrow:     "Дорогие родные и близкие!",
        introTitle:       "Будем счастливы видеть вас",
        introText1:       "В нашей жизни наступает самый волнующий и долгожданный день. Мы хотим разделить наше счастье с теми, кто нам особенно дорог!",

        parentsLabel:     "Приглашают родители:",
        parentsNames:     "Марат - Сәуле",

        detailsEyebrow:   "Программа дня",
        detailsTitle:     "Где и когда?",
        dateLabel:        "Дата",
        dateValue:        "19 Июля 2026 года",
        timeLabel:        "Время",
        timeValue:        "Сбор гостей: 17:00",
        placeLabel:       "Место",
        placeValue:       "Ресторан «Royal Tulip», Алматы",
        mapBtn:           "Показать на карте",

        paletteEyebrow:   "Дресс-код",
        paletteTitle:     "Пожелания по цвету",
        paletteText:      "Мы будем признательны, если вы поддержите цветовую гамму нашего праздника в своих нарядах.",

        timerEyebrow:     "Обратный отсчет",
        timerTitle:       "До события осталось",
        tDays:            "Дней",
        tHours:           "Часов",
        tMins:            "Минут",
        tSecs:            "Секунд",

        rsvpEyebrow:      "Ваше присутствие",
        rsvpTitle:        "Анкета гостя",
        rsvpSubtitle:     "Пожалуйста, подтвердите свое присутствие до 10 Июля 2026.",
        rsvpName:         "Ваше имя и фамилия",
        rsvpAttendance:   "Сможете ли вы прийти?",
        rsvpSelect:       "Выберите...",
        rsvpYes:          "Да, с удовольствием!",
        rsvpNo:           "К сожалению, не смогу",
        rsvpSubmit:       "Отправить",
        rsvpSuccessMsg:   "Спасибо! Мы вас ждём! 🎉",

        footerTagline:    "С любовью ❤️"
    },
    kz: {
        pageTitle:        "Шақыру | Арман мен Айгерім",
        openingKicker:    "Тойға шақыру",
        openingTitle:     "Арман & Айгерім",
        openingText:      "Бұл ерекше күнді бізбен бірге бөлісуге шақырамыз.",
        openButton:       "Шақыруды ашу",

        heroKicker:       "Үйлену тойы",
        heroNameOne:      "Арман",
        heroNameTwo:      "Айгерім",
        heroDateString:   "19 Шілде 2026",

        introEyebrow:     "Құрметті ағайын-туыс!",
        introTitle:       "Сіздерді күтеміз",
        introText1:       "Өміріміздегі ең маңызды әрі ұмытылмас күнді жақындарымызбен бірге өткізгіміз келеді!",

        parentsLabel:     "Той иелері:",
        parentsNames:     "Марат - Сәуле",

        detailsEyebrow:   "Той бағдарламасы",
        detailsTitle:     "Қайда және қашан?",
        dateLabel:        "Күні",
        dateValue:        "2026 жылдың 19 Шілдесі",
        timeLabel:        "Уақыты",
        timeValue:        "Қонақтардың жиналуы: 17:00",
        placeLabel:       "Өтетін орны",
        placeValue:       "«Royal Tulip» мейрамханасы, Алматы",
        mapBtn:           "Картадан көру",

        paletteEyebrow:   "Дресс-код",
        paletteTitle:     "Киім үлгісі",
        paletteText:      "Тойдың түс гаммасына сай киініп келсеңіздер, ризамыз.",

        timerEyebrow:     "Санақ",
        timerTitle:       "Тойға қалған уақыт",
        tDays:            "Күн",
        tHours:           "Сағат",
        tMins:            "Минут",
        tSecs:            "Секунд",

        rsvpEyebrow:      "Қатысуыңыз",
        rsvpTitle:        "Қонақ сауалнамасы",
        rsvpSubtitle:     "Келетініңізді 10 Шілдеге дейін растауыңызды сұраймыз.",
        rsvpName:         "Аты-жөніңіз",
        rsvpAttendance:   "Тойға келесіз бе?",
        rsvpSelect:       "Таңдаңыз...",
        rsvpYes:          "Я, қуана келемін!",
        rsvpNo:           "Өкінішке орай, келе алмаймын",
        rsvpSubmit:       "Жіберу",
        rsvpSuccessMsg:   "Рахмет! Сізді күтеміз! 🎉",

        footerTagline:    "Сүйіспеншілікпен ❤️"
    }
};

const DEFAULT_LANGUAGE  = "ru";
const LANG_STORAGE_KEY  = "arman-aigerim-language";
let currentLang         = DEFAULT_LANGUAGE;

/* ---- LANGUAGE ---- */
function applyLanguage(lang) {
    currentLang = CONTENT[lang] ? lang : DEFAULT_LANGUAGE;
    const copy  = CONTENT[currentLang];

    document.documentElement.lang = currentLang === "kz" ? "kk" : "ru";
    document.title                 = copy.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(copy, key)) {
            el.textContent = copy[key];
        }
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
    });

    window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
}

document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

/* ---- OPENING SCREEN ---- */
const openBtn      = document.getElementById("open-button");
const openScreen   = document.getElementById("opening-screen");

if (openBtn && openScreen) {
    openBtn.addEventListener("click", () => {
        openScreen.classList.add("is-open");

        // Try starting audio on this user gesture
        const audio = document.getElementById("bg-audio");
        if (audio && !isPlaying) {
            audio.play()
                .then(() => {
                    isPlaying = true;
                    updateMusicIcon();
                })
                .catch(() => {}); // silently fail — user can tap music btn
        }
    }, { once: true });
}

/* ---- MUSIC PLAYER ---- */
let isPlaying = false;
const musicBtn  = document.getElementById("music-btn");
const bgAudio   = document.getElementById("bg-audio");
const musicIcon = document.getElementById("music-icon");

function updateMusicIcon() {
    if (!musicIcon) return;
    musicIcon.textContent = isPlaying ? "⏸️" : "🎵";
    if (musicBtn) musicBtn.setAttribute("aria-label", isPlaying ? "Выключить музыку" : "Включить музыку");
}

if (musicBtn && bgAudio) {
    musicBtn.addEventListener("click", () => {
        if (isPlaying) {
            bgAudio.pause();
            isPlaying = false;
        } else {
            bgAudio.play().catch(() => {});
            isPlaying = true;
        }
        updateMusicIcon();
    });
}

// Pause music when user leaves tab
document.addEventListener("visibilitychange", () => {
    if (document.hidden && bgAudio && isPlaying) {
        bgAudio.pause();
    } else if (!document.hidden && bgAudio && isPlaying) {
        bgAudio.play().catch(() => {});
    }
});

/* ---- COUNTDOWN TIMER ---- */
// Target: July 19, 2026, 17:00 local
const TARGET = new Date("2026-07-19T17:00:00").getTime();

const elDays  = document.getElementById("t-days");
const elHours = document.getElementById("t-hours");
const elMins  = document.getElementById("t-mins");
const elSecs  = document.getElementById("t-secs");

function pad(n) { return n < 10 ? "0" + n : String(n); }

function updateTimer() {
    const diff = TARGET - Date.now();

    if (diff <= 0) {
        if (elDays)  elDays.textContent  = "00";
        if (elHours) elHours.textContent = "00";
        if (elMins)  elMins.textContent  = "00";
        if (elSecs)  elSecs.textContent  = "00";
        return;
    }

    if (elDays)  elDays.textContent  = pad(Math.floor(diff / 86400000));
    if (elHours) elHours.textContent = pad(Math.floor((diff % 86400000) / 3600000));
    if (elMins)  elMins.textContent  = pad(Math.floor((diff % 3600000) / 60000));
    if (elSecs)  elSecs.textContent  = pad(Math.floor((diff % 60000) / 1000));
}

// Run immediately, then every second
updateTimer();
setInterval(updateTimer, 1000);

/* ---- RSVP FORM ---- */
const rsvpForm    = document.getElementById("rsvp-form");
const rsvpSuccess = document.getElementById("rsvp-success");

if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name       = rsvpForm.querySelector("#rsvp-name").value.trim();
        const attendance = rsvpForm.querySelector("#rsvp-attendance").value;

        if (!name || !attendance) return;

        // Show success state
        rsvpForm.hidden    = true;
        rsvpSuccess.hidden = false;

        // Update success message in current language
        const msgEl = rsvpSuccess.querySelector("[data-i18n='rsvpSuccessMsg']");
        if (msgEl) msgEl.textContent = CONTENT[currentLang].rsvpSuccessMsg;
    });
}

/* ---- INIT ---- */
document.addEventListener("DOMContentLoaded", () => {
    // AOS animations
    if (typeof AOS !== "undefined") {
        AOS.init({
            once: true,
            offset: 40,
            duration: 800,
            easing: "ease-out-cubic",
            disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        });
    }

    // Restore language
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    applyLanguage(saved || DEFAULT_LANGUAGE);
});
