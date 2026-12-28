// =========================================================================
// ЛОГИКА ПОИСКА И ОТРИСОВКИ КАРТОЧЕК
// =========================================================================
// База данных хранится в data.js (подключается ПЕРЕД этим файлом):
//   <script src="data.js"></script>
//   <script src="apps.js"></script>
// =========================================================================

const searchInput = document.getElementById('searchInput');
const appsGrid = document.getElementById('appsGrid');
const notFound = document.getElementById('notFound');

// -------------------------------------------------------------------------
// Экранирование HTML в полях приложения
// -------------------------------------------------------------------------
function escapeHtml(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// -------------------------------------------------------------------------
// Подсветка совпадения в строке
// -------------------------------------------------------------------------
function highlight(text, query) {
    const safeText = escapeHtml(text);
    if (!query) return safeText;

    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(' + safeQuery + ')', 'ig');

    return safeText.replace(re, '<mark>$1</mark>');
}

// -------------------------------------------------------------------------
// Debounce — задержка перед вызовом функции
// -------------------------------------------------------------------------
function debounce(fn, delay) {
    let timer = null;
    return function () {
        const args = arguments;
        const ctx = this;
        clearTimeout(timer);
        timer = setTimeout(function () {
            fn.apply(ctx, args);
        }, delay);
    };
}

// -------------------------------------------------------------------------
// Создание одной карточки
// -------------------------------------------------------------------------
function createCard(app, query) {
    const card = document.createElement('article');
    card.className = 'card';

    const titleHtml = query
        ? highlight(app.title || '', query)
        : escapeHtml(app.title || '');

    const descHtml = query
        ? highlight(app.description || '', query)
        : escapeHtml(app.description || '');

    card.innerHTML =
        '<div>' +
            '<div class="card-header">' +
                '<img src="' + escapeHtml(app.icon || '') + '" ' +
                     'alt="' + escapeHtml(app.title || '') + '" ' +
                     'class="app-icon">' +
                '<div>' +
                    '<h2 class="app-title">' + titleHtml + '</h2>' +
                    '<div class="app-version">' + escapeHtml(app.version || '') + '</div>' +
                '</div>' +
            '</div>' +
            '<p class="app-desc">' + descHtml + '</p>' +
        '</div>' +
        '<a href="' + escapeHtml(app.apkUrl || '#') + '" ' +
           'class="btn-download" download>Скачать APK</a>';

    return card;
}

// -------------------------------------------------------------------------
// Отрисовка результатов
// -------------------------------------------------------------------------
function renderApps(query) {
    const q = (query || '').trim().toLowerCase();

    appsGrid.innerHTML = '';

    if (q === '') {
        notFound.style.display = 'none';
        updateCounter(0);
        return;
    }

    if (typeof appsDatabase === 'undefined' || !Array.isArray(appsDatabase)) {
        console.error('appsDatabase не загружена. Подключите data.js перед apps.js');
        notFound.style.display = 'block';
        updateCounter(0);
        return;
    }

    const filteredApps = appsDatabase.filter(function (app) {
        const title = (app.title || '').toLowerCase();
        const desc = (app.description || '').toLowerCase();
        return title.indexOf(q) !== -1 || desc.indexOf(q) !== -1;
    });

    if (filteredApps.length === 0) {
        notFound.style.display = 'block';
        updateCounter(0);
        return;
    }

    notFound.style.display = 'none';
    updateCounter(filteredApps.length);

    filteredApps.forEach(function (app) {
        appsGrid.appendChild(createCard(app, q));
    });
}

// -------------------------------------------------------------------------
// Счётчик результатов
// -------------------------------------------------------------------------
function updateCounter(count) {
    let counter = document.getElementById('resultCounter');
    if (!counter) {
        counter = document.createElement('p');
        counter.id = 'resultCounter';
        counter.className = 'search-hint';
        counter.style.marginTop = '8px';
        document.querySelector('.hero').appendChild(counter);
    }
    counter.textContent = count > 0 ? ('Найдено: ' + count) : '';
}

// -------------------------------------------------------------------------
// Очистка поиска
// -------------------------------------------------------------------------
function clearSearch() {
    searchInput.value = '';
    renderApps('');
    searchInput.focus();
}

// -------------------------------------------------------------------------
// События ввода
// -------------------------------------------------------------------------
const renderDebounced = debounce(function (value) {
    renderApps(value);
}, 150);

searchInput.addEventListener('input', function () {
    renderDebounced(this.value);
});

searchInput.addEventListener('change', function () {
    renderApps(this.value);
});

searchInput.addEventListener('keyup', function (e) {
    if (e.key === 'Escape') {
        clearSearch();
    }
});

searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        renderApps(this.value);
    }
});

searchInput.addEventListener('search', function () {
    renderApps(this.value);
});
