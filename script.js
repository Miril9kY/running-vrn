// ===== РЕАЛЬНЫЕ МЕРОПРИЯТИЯ (кроме 5 вёрст) =====
const events = [
    {
        name: "Воронежский полумарафон / ЗаБег.РФ",
        date: "2026-05-23",
        distance: "5 км, 10 км, 21.1 км",
        location: "Фестиваль спорта 'Серебряный остров', Воронеж",
        age: "6+ (с родителями), 16+ (самостоятельно)",
        registration: "#",
        type: "Платный",
        description: "Всероссийский полумарафон. Регистрация на сайте организатора.",
        is5verst: false
    },
    {
        name: "Зелёный марафон Сбербанка",
        date: "2026-05-30",
        distance: "4.2 км, 420 м (детский), 4.2 км (ходьба)",
        location: "СОК «Олимпик», Московский пр., 150",
        age: "0+",
        registration: "https://reg.greenmarathon.sberbank.ru",
        type: "Бесплатный",
        description: "Благотворительный семейный праздник. Предварительная выдача номеров 26–28 мая.",
        is5verst: false
    },
    {
        name: "Фестиваль спорта «Серебряный остров»",
        date: "2026-06-21",
        distance: "5 км",
        location: "Фестиваль спорта 'Серебряный остров', Воронеж",
        age: "6+",
        registration: "#",
        type: "Бесплатный",
        description: "Забег на 5 км в рамках фестиваля. Регистрация на сайте организатора.",
        is5verst: false
    }
];

// ===== СТАНЦИИ 5 ВЕРСТ =====
const stations = [
    {
        name: "5 верст Центральный парк (Парк Динамо)",
        time: "Суббота, 9:00",
        location: "Парк Динамо (Центральный парк)",
        registration: "https://5verst.ru/central"
    },
    {
        name: "5 верст Парк Танаис",
        time: "Суббота, 9:00",
        location: "Парк Танаис (Юго-Западный район)",
        registration: "https://5verst.ru/tanais"
    }
];

// ===== СОВЕТЫ (9 ШТУК) =====
const tipsData = [
    { title: "Обувь", text: "Используйте беговые кроссовки с хорошей амортизацией. Заменяйте их каждые 500–800 километров пробега." },
    { title: "Вода", text: "Употребляйте воду за 1–1.5 часа до старта. На дистанциях свыше 10 километров рекомендуется пить каждые 3–5 километров небольшими глотками." },
    { title: "Разминка", text: "Перед каждым забегом обязательно выполняйте разминку в течение 5–10 минут: суставная гимнастика, лёгкий бег, динамические упражнения." },
    { title: "Темп", text: "Подбирайте комфортный темп бега. Ориентируйтесь на «разговорный темп» — вы можете говорить полными предложениями без одышки." },
    { title: "Восстановление", text: "После финиша не останавливайтесь резко. Выполните заминку: ходьба в течение 5–10 минут, затем статическая растяжка основных групп мышц." },
    { title: "Экипировка", text: "На старт рекомендуется брать бутылку воды, головной убор (кепку или бандану), а в солнечную погоду — солнцезащитный крем." },
    { title: "Погода и одежда", text: "Одевайтесь по погоде. В жаркую погоду выбирайте светлую дышащую одежду. В прохладную погоду используйте термобельё и ветровку." },
    { title: "Питание перед стартом", text: "За 1.5–2 часа до забега рекомендуется приём углеводной пищи: банан, овсяная каша, тост с мёдом или зерновой хлеб." },
    { title: "Психологическая подготовка", text: "Избегайте сравнения своего результата с результатами других участников. Сосредоточьтесь на собственном комфорте и получении удовольствия от бега." }
];

function renderTips() {
    const container = document.getElementById('tips-grid');
    if (!container) return;
    container.innerHTML = tipsData.map(tip => `
        <div class="tip">
            <h3>${tip.title}</h3>
            <p>${tip.text}</p>
        </div>
    `).join('');
}

function formatDate(dateStr) {
    if (!dateStr || dateStr === "каждую субботу") return "каждую субботу";
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    const [year, month, day] = dateStr.split('-');
    return `${parseInt(day)} ${months[parseInt(month) - 1]}`;
}

function renderEvents(eventsArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (eventsArray.length === 0) {
        container.innerHTML = '<p style="text-align:center;">Мероприятий не найдено</p>';
        return;
    }
    container.innerHTML = eventsArray.map(event => `
        <div class="event-card">
            <h3>${event.name}</h3>
            <span class="event-date">${formatDate(event.date)}</span>
            <div class="event-info">
                <span>📍 ${event.location}</span>
                <span>📏 ${event.distance}</span>
                <span>👥 ${event.age}</span>
            </div>
            <span class="event-type">${event.type}</span>
            <p style="margin-top: 12px;">${event.description}</p>
            <a href="${event.registration}" target="_blank" class="event-link">Подробнее →</a>
        </div>
    `).join('');
}

function renderStations() {
    const container = document.getElementById('stations');
    if (!container) return;
    container.innerHTML = stations.map(station => `
        <div class="station-card">
            <h4>${station.name}</h4>
            <p>⏰ ${station.time}</p>
            <p>📍 ${station.location}</p>
            <a href="${station.registration}" target="_blank">Регистрация</a>
        </div>
    `).join('');
}

function renderUpcomingEvents() {
    const container = document.getElementById('upcoming-events');
    if (!container) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const fiveVerstCards = stations.map(station => `
        <div class="event-card">
            <h3>${station.name}</h3>
            <span class="event-date">каждую субботу</span>
            <div class="event-info">
                <span>📍 ${station.location}</span>
                <span>📏 5 км</span>
                <span>👥 6+</span>
            </div>
            <span class="event-type">Бесплатный</span>
            <p style="margin-top: 12px;">Еженедельный бесплатный забег. Суббота, 9:00. Приходите к 8:45 на разминку.</p>
            <a href="${station.registration}" target="_blank" class="event-link">Подробнее →</a>
        </div>
    `).join('');
    
    let otherEvents = events.filter(e => new Date(e.date) >= today);
    otherEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let otherCards = otherEvents.map(event => `
        <div class="event-card">
            <h3>${event.name}</h3>
            <span class="event-date">${formatDate(event.date)}</span>
            <div class="event-info">
                <span>📍 ${event.location}</span>
                <span>📏 ${event.distance}</span>
                <span>👥 ${event.age}</span>
            </div>
            <span class="event-type">${event.type}</span>
            <p style="margin-top: 12px;">${event.description}</p>
            <a href="${event.registration}" target="_blank" class="event-link">Подробнее →</a>
        </div>
    `).join('');
    
    container.innerHTML = fiveVerstCards + otherCards;
}

// ===== КАЛЕНДАРЬ =====
let currentDate = new Date();

function getEventsByDate(dateStr) {
    return events.filter(e => e.date === dateStr);
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startWeekday = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    const daysPrev = new Date(year, month, 0).getDate();

    const calendarGrid = document.getElementById('calendarGrid');
    const monthYearDisplay = document.getElementById('currentMonthYear');
    if (!calendarGrid || !monthYearDisplay) return;

    monthYearDisplay.textContent = `${firstDay.toLocaleString('ru', { month: 'long' })} ${year}`;

    const eventDates = new Map();
    events.forEach(e => {
        if (!eventDates.has(e.date)) eventDates.set(e.date, []);
        eventDates.get(e.date).push(e);
    });

    let html = '';
    const prevDays = startWeekday === 0 ? 6 : startWeekday - 1;
    for (let i = 0; i < prevDays; i++) {
        html += `<div class="calendar-day other-month">${daysPrev - prevDays + i + 1}</div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const currentDayOfWeek = new Date(year, month, d).getDay();
        const isSaturday = (currentDayOfWeek === 6);
        
        let extraClass = '';
        const hasEventsOnDate = eventDates.has(dateStr);
        
        if (hasEventsOnDate) {
            const eventsOnDate = eventDates.get(dateStr);
            const hasOther = eventsOnDate.some(e => e.is5verst !== true);
            
            if (hasOther) {
                extraClass = 'has-event';
            } else if (isSaturday) {
                extraClass = 'has-fiveverst';
            }
        } else if (isSaturday) {
            extraClass = 'has-fiveverst';
        }
        
        html += `<div class="calendar-day ${extraClass}" data-date="${dateStr}">${d}</div>`;
    }

    calendarGrid.innerHTML = html;

    // Обработчики кликов на дни
    document.querySelectorAll('.calendar-day[data-date]').forEach(day => {
        day.addEventListener('click', () => {
            const dateStr = day.getAttribute('data-date');
            const [year, month, d] = dateStr.split('-');
            const dayOfWeek = new Date(parseInt(year), parseInt(month)-1, parseInt(d)).getDay();
            const isSaturday = (dayOfWeek === 6);
            
            let dayEvents = getEventsByDate(dateStr);
            
            if (isSaturday && dayEvents.filter(e => !e.is5verst).length === 0) {
                dayEvents = [
                    {
                        name: "5 верст (Центральный парк / Парк Танаис)",
                        distance: "5 км",
                        age: "6+",
                        type: "Бесплатный",
                        location: "Парк Динамо или Парк Танаис",
                        registration: "https://5verst.ru",
                        description: "Еженедельный бесплатный забег. Каждую субботу в 9:00. Приходите к 8:45 на разминку."
                    }
                ];
            }
            
            const container = document.getElementById('selected-day-events');
            const list = document.getElementById('day-events-list');
            const label = document.getElementById('selectedDateLabel');
            
            if (dayEvents.length === 0) {
                container.style.display = 'none';
                return;
            }
            
            label.textContent = formatDate(dateStr);
            list.innerHTML = dayEvents.map(e => `
                <div class="day-event-item">
                    <strong>${e.name}</strong><br>
                    ${e.distance} | ${e.age} | ${e.type}<br>
                    📍 ${e.location}<br>
                    <a href="${e.registration}" target="_blank">Подробнее</a>
                </div>
            `).join('');
            container.style.display = 'block';
        });
    });

    // Всплывающие подсказки
    const dayElements = document.querySelectorAll('.calendar-day[data-date]');
    let tooltip = document.querySelector('.calendar-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.className = 'calendar-tooltip';
        document.body.appendChild(tooltip);
    }

    dayElements.forEach(day => {
        const dateStr = day.getAttribute('data-date');
        const [year, month, d] = dateStr.split('-');
        const dayOfWeek = new Date(parseInt(year), parseInt(month)-1, parseInt(d)).getDay();
        const isSaturday = (dayOfWeek === 6);
        
        let eventsOnDay = getEventsByDate(dateStr);
        let eventNames = eventsOnDay.map(e => e.name).join(', ');
        
        if (isSaturday && eventsOnDay.filter(e => !e.is5verst).length === 0) {
            eventNames = "5 верст (Центральный парк и Парк Танаис)";
        } else if (isSaturday && eventsOnDay.some(e => !e.is5verst)) {
            const hasFiveVerstInEvents = eventsOnDay.some(e => e.is5verst);
            if (!hasFiveVerstInEvents) {
                eventNames = eventNames + ", 5 верст";
            }
        }
        
        if (!eventNames) return;

        const onMouseEnter = (e) => {
            tooltip.textContent = eventNames;
            tooltip.style.display = 'block';
            tooltip.style.left = (e.pageX + 15) + 'px';
            tooltip.style.top = (e.pageY - 30) + 'px';
        };
        const onMouseLeave = () => {
            tooltip.style.display = 'none';
        };
        const onMouseMove = (e) => {
            tooltip.style.left = (e.pageX + 15) + 'px';
            tooltip.style.top = (e.pageY - 30) + 'px';
        };

        day.removeEventListener('mouseenter', onMouseEnter);
        day.removeEventListener('mouseleave', onMouseLeave);
        day.removeEventListener('mousemove', onMouseMove);
        
        day.addEventListener('mouseenter', onMouseEnter);
        day.addEventListener('mouseleave', onMouseLeave);
        day.addEventListener('mousemove', onMouseMove);
    });
}

function initCalendarNavigation() {
    const prev = document.getElementById('prevMonth');
    const next = document.getElementById('nextMonth');
    if (prev) prev.addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); });
    if (next) next.addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); });
}

// Меню и вкладки
function initMenuAndTabs() {
    const burger = document.getElementById('menuBurger');
    const menu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');
    const closeBtn = document.getElementById('menuClose');

    const openMenu = () => { menu.classList.add('open'); overlay.classList.add('open'); };
    const closeMenu = () => { menu.classList.remove('open'); overlay.classList.remove('open'); };

    if (burger) burger.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    const tabs = document.querySelectorAll('.side-nav-link');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            contents.forEach(content => content.classList.remove('active'));
            const activeTab = document.getElementById(`tab-${tabId}`);
            if (activeTab) activeTab.classList.add('active');
            closeMenu();
        });
    });
}

// Запуск
document.addEventListener('DOMContentLoaded', () => {
    renderUpcomingEvents();
    renderEvents(events, 'all-events');
    renderStations();
    renderCalendar();
    initCalendarNavigation();
    initMenuAndTabs();
    renderTips();
});