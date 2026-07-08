// server.js - Веб-сервер на Node.js + Express

const express = require('express');
const path = require('path');
const fs = require('fs');

// Создаем экземпляр приложения Express
const app = express();
const PORT = process.env.PORT || 3000;

// ---------- НАСТРОЙКИ ----------

// Указываем папку со статическими файлами (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Настройка для парсинга JSON и URL-encoded данных (на случай, если понадобится)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- МАРШРУТЫ ----------

// Главная страница - отдаем HTML-резюме
app.get('/', (req, res) => {
    // Вариант 1: Отправляем HTML-файл напрямую
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Маршрут для проверки работы сервера (health check)
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        message: 'Сервер работает!'
    });
});

// Маршрут для получения информации о резюме в формате JSON
app.get('/api/resume', (req, res) => {
    const resumeData = {
        name: 'Илья Бобров',
        position: 'Junior Frontend-разработчик',
        phone: '+375299995000',
        email: 'ilyabo1113@gmail.com',
        github: 'github.com/Fallout1352',
        location: 'Витебск → Минск (планирую)',
        summary: 'Frontend-разработчик. Владею JavaScript, C++, HTML, CSS. Ищу позицию Junior-разработчика в компании.',
        skills: {
            languages: ['C++', 'JavaScript'],
            frameworks: ['React'],
            tools: ['Docker', 'Git']
        },
        languages: [
            { name: 'Русский', level: 'Родной' },
            { name: 'Английский', level: 'A2 (Pre-Intermediate)' }
        ],
        projects: [
            {
                name: 'Todo-приложение на React',
                type: 'Учебный проект',
                description: 'Одностраничное приложение для управления задачами с фильтрацией, локальным хранилищем и адаптивным дизайном.',
                technologies: ['React', 'CSS Modules', 'localStorage']
            },
            {
                name: 'Калькулятор на JavaScript',
                type: 'Пет-проект',
                description: 'Классический калькулятор с базовыми операциями, историей вычислений и поддержкой клавиатуры.',
                technologies: ['JavaScript', 'HTML5', 'CSS3']
            }
        ],
        education: {
            institution: 'Полоцкий государственный университет (ПГУ)',
            faculty: 'Факультет информационных технологий',
            status: 'Студент (очное отделение)',
            graduationYear: 2029
        }
    };
    
    res.json(resumeData);
});

// Обработка ошибки 404 (страница не найдена)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Обработка ошибок сервера
app.use((err, req, res, next) => {
    console.error('Ошибка сервера:', err.stack);
    res.status(500).json({
        error: 'Внутренняя ошибка сервера',
        message: err.message
    });
});

// ---------- ЗАПУСК СЕРВЕРА ----------

app.listen(PORT, () => {
    console.log('\x1b[32m%s\x1b[0m', '✅ Сервер успешно запущен!');
    console.log('\x1b[36m%s\x1b[0m', `📍 Адрес: http://localhost:${PORT}`);
    console.log('\x1b[33m%s\x1b[0m', '📄 Откройте браузер и перейдите по ссылке выше');
    console.log('\x1b[90m%s\x1b[0m', `🔄 Для остановки сервера нажмите Ctrl+C`);
    console.log('\nДоступные маршруты:');
    console.log(`  • GET  /            - Главная страница с резюме`);
    console.log(`  • GET  /api/health  - Проверка состояния сервера`);
    console.log(`  • GET  /api/resume  - Данные резюме в формате JSON`);
});