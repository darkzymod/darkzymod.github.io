// =========================================================================
// БАЗА ПРИЛОЖЕНИЙ И МОДОВ (Добавляйте и редактируйте свои файлы здесь)
// =========================================================================
const appsDatabase = [
    {
    }

    // ЧТОБЫ ДОБАВИТЬ НОВЫЙ МОД:
    // Поставьте запятую после закрывающей скобки } выше, скопируйте блок ниже и заполните своими данными:
    /*
    ,{
        title: "Название приложения",
        version: "v1.0 • Mod",
        description: "Краткое описание того, что взломано или добавлено.",
        icon: "https://ссылка-на-картинку.png",
        apkUrl: "https://ссылка-на-файл.apk"
    }
    */
];


// =========================================================================
// ЛОГИКА ПОИСКА И ОТРИСОВКИ КАРТОЧЕК (Здесь менять ничего не нужно)
// =========================================================================
const searchInput = document.getElementById('searchInput');
const appsGrid = document.getElementById('appsGrid');
const notFound = document.getElementById('notFound');

searchInput.addEventListener('input', function() {
    const query = this.value.trim().toLowerCase();
    
    appsGrid.innerHTML = '';

    if (query === '') {
        notFound.style.display = 'none';
        return;
    }

    const filteredApps = appsDatabase.filter(app => 
        app.title.toLowerCase().includes(query) || 
        app.description.toLowerCase().includes(query)
    );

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
                    <img src="${app.icon}" alt="${app.title}" class="app-icon">
                    <div>
                        <h2 class="app-title">${app.title}</h2>
                        <div class="app-version">${app.version}</div>
                    </div>
                </div>
                <p class="app-desc">${app.description}</p>
            </div>
            <a href="${app.apkUrl}" class="btn-download" download>Скачать APK</a>
        `;
        appsGrid.appendChild(card);
    });
});
