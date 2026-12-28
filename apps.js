// =========================================================================
// БАЗА ПРИЛОЖЕНИЙ И МОДОВ (Добавляйте и редактируйте свои файлы здесь)
// =========================================================================
const appsDatabase = [
    // ЧТОБЫ ДОБАВИТЬ НОВЫЙ МОД:
    // Скопируйте блок ниже, вставьте его сюда и заполните своими данными:
    /*
    {
        title: "Название приложения",
        version: "v1.0 • Mod",
        description: "Краткое описание того, что взломано или добавлено.",
        icon: "https://ссылка-на-картинку.png",
        apkUrl: "https://ссылка-на-файл.apk"
    },
    */
];


// =========================================================================
// ЛОГИКА ПОИСКА И ОТРИСОВКИ КАРТОЧЕК (Здесь менять ничего не нужно)
// =========================================================================
const searchInput = document.getElementById('searchInput');
const appsGrid = document.getElementById('appsGrid');
const notFound = document.getElementById('notFound');

function renderApps(query) {
    const q = (query || '').trim().toLowerCase();

    appsGrid.innerHTML = '';

    if (q === '') {
        notFound.style.display = 'none';
        return;
    }

    const filteredApps = appsDatabase.filter(app => {
        const title = (app.title || '').toLowerCase();
        const desc = (app.description || '').toLowerCase();
        return title.includes(q) || desc.includes(q);
    });

    if (filteredApps.length === 0) {
        notFound.style.display = 'block';
        return;
    }

    notFound.style.display = 'none';

    filteredApps.forEach(app => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <div>
                <div class="card-header">
                    <img src="${app.icon || ''}" alt="${app.title || ''}" class="app-icon">
                    <div>
                        <h2 class="app-title">${app.title || ''}</h2>
                        <div class="app-version">${app.version || ''}</div>
                    </div>
                </div>
                <p class="app-desc">${app.description || ''}</p>
            </div>
            <a href="${app.apkUrl || '#'}" class="btn-download" download>Скачать APK</a>
        `;
        appsGrid.appendChild(card);
    });
}

// Дублируем события — на мобильных input может не срабатывать
searchInput.addEventListener('input', function() { renderApps(this.value); });
searchInput.addEventListener('change', function() { renderApps(this.value); });
searchInput.addEventListener('keyup', function() { renderApps(this.value); });
searchInput.addEventListener('search', function() { renderApps(this.value); });
