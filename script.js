/**
 * Aqlli Qurilish - Smart Construction Demo
 * Frontend-only JavaScript Application
 * 
 * Features:
 * - Dashboard with statistics
 * - Project Management (CRUD)
 * - Material Management with low quantity warnings
 * - AI Planning Simulation
 * - Safety Monitoring Simulation
 * - Multi-language Support (UZ/EN/RU)
 */

// ============================================
// Multi-language Translation System
// ============================================

/**
 * Translation dictionary - All website texts in Uzbek (UZ), English (EN), and Russian (RU)
 * Default language: Uzbek (uz)
 */
const translations = {
    uz: {
        // Navigation
        nav: {
            dashboard: "Boshqaruv paneli",
            projects: "Loyihalar",
            materials: "Materiallar",
            aiPlanning: "AI Rejalashtirish",
            safety: "Xavfsizlik",
            about: "Biz haqimizda",
            contact: "Bog'lanish"
        },
        // Logo
        logo: {
            subtitle: "Aqlli Qurilish Boshqaruvi"
        },
        // Dashboard
        dashboard: {
            title: "Boshqaruv paneli",
            totalProjects: "Jami loyihalar",
            totalBudget: "Jami byudjet",
            activeProjects: "Faol loyihalar",
            safetyAlerts: "Xavfsizlik ogohlantirishlari",
            recentProjects: "So'nggi loyihalar",
            noProjects: "Hozircha loyihalar yo'q. Boshlash uchun loyiha qo'shing."
        },
        // Projects
        projects: {
            title: "Loyiha boshqaruvi",
            addNew: "Yangi loyiha qo'shish",
            projectName: "Loyiha nomi",
            projectNamePlaceholder: "masalan, Ofis binosi A",
            budget: "Byudjet ($)",
            budgetPlaceholder: "50000",
            deadline: "Muddat",
            status: "Holat",
            statusPlanning: "Rejalashtirish",
            statusActive: "Faol",
            statusOnHold: "To'xtatilgan",
            statusCompleted: "Tugallangan",
            addProject: "Loyiha qo'shish",
            allProjects: "Barcha loyihalar",
            noProjectsYet: "Hozircha loyihalar qo'shilmagan. Yuqoridagi formani to'ldiring.",
            delete: "O'chirish",
            deleteConfirm: "Bu loyihani o'chirishni xohlaysizmi?",
            budgetLabel: "Byudjet",
            deadlineLabel: "Muddat"
        },
        // Materials
        materials: {
            title: "Material boshqaruvi",
            addMaterial: "Material qo'shish",
            materialName: "Material nomi",
            materialNamePlaceholder: "masalan, Sement, Po'lat pruslar",
            quantity: "Miqdor",
            quantityPlaceholder: "100",
            pricePerUnit: "Birlik narxi ($)",
            pricePlaceholder: "25.50",
            addMaterialBtn: "Material qo'shish",
            inventory: "Materiallar inventori",
            noMaterialsYet: "Hozircha materiallar qo'shilmagan. Yuqoridagi formani to'ldiring.",
            lowStock: "⚠️ Kam zaxira",
            quantityLabel: "Miqdor",
            priceLabel: "Narx",
            totalValue: "Jami qiymat"
        },
        // AI Planning
        aiPlanning: {
            title: "AI loyiha rejalashtirish",
            description: "Loyihalaringiz uchun AI takliflarni oling",
            analyze: "🤖 Loyihani tahlil qilish",
            suggestions: "AI takliflar",
            analyzing: "Loyihalar tahlil qilinmoqda..."
        },
        // Safety
        safety: {
            title: "Xavfsizlik monitoringi",
            description: "Xavfsizlik ogohlantirishlarini kuzatish va simulyatsiya qilish",
            simulateAlert: "⚠️ Xavfsizlik ogohlantirishini simulyatsiya qilish",
            recentAlerts: "So'nggi xavfsizlik ogohlantirishlari",
            noAlerts: "Hozircha xavfsizlik ogohlantirishlari yo'q."
        },
        // About
        about: {
            title: "Aqlli Qurilish haqida",
            whatIs: "Aqlli Qurilish nima?",
            description: "Aqlli Qurilish (Smart Construction) - bu qurilish sanoatini inqilob qilish uchun sun'iy intellekt va zamonaviy texnologiyalardan foydalanadigan innovatsion qurilish boshqaruvi platformasi. Biz loyiha rejalashtirish, material optimallashtirish va xavfsizlik monitoringi uchun aqlli yechimlarni taqdim etamiz.",
            mission: "Bizning missiyamiz",
            missionText: "Qurilish sanoatini AI quvvatli vositalar orqali o'zgartirish, unumdorlikni oshirish, xarajatlarni kamaytirish, xavfsizlik standartlarini yaxshilash va qurilish jarayonida aqlliroq qarorlar qabul qilishni ta'minlash. Biz an'anaviy qurilish amaliyotlari va zamonaviy texnologiyalar orasidagi bo'shliqni to'ldirishni maqsad qilamiz.",
            vision: "Bizning vizyonimiz",
            visionText: "Dunyoda innovatsiya va mukammallik bilan tanilgan yetakchi aqlli qurilish boshqaruvi platformasiga aylanish. Biz har bir qurilish loyihasi aqlli avtomatlashtirish, bashoratli tahlil va real vaqtda ko'rsatkichlardan foydalanadigan kelajakni ko'ramiz.",
            aiPowers: "AI qurilishni qanday quvvatlaydi",
            aiDescription: "Bizning platformamiz qurilish boshqaruvini yaxshilash uchun sun'iy intellektni turli usullarda qo'llaydi:",
            projectPlanning: "Loyiha rejalashtirish",
            projectPlanningDesc: "AI algoritmlari loyiha talablarini, vaqt jadvalini va resurslar mavjudligini tahlil qilib, optimal loyiha rejalarini yaratadi.",
            materialOptimization: "Material optimallashtirish",
            materialOptimizationDesc: "Aqlli material boshqaruvi tizimlari inventar darajasini kuzatadi va loyiha progressiga asoslanib material ehtiyojlarini bashorat qiladi.",
            safetyMonitoring: "Xavfsizlik monitoringi",
            safetyMonitoringDesc: "Kuchli xavfsizlik monitoringi potentsial xavflarni aniqlash uchun naqsh tanib olishdan foydalanadi va real vaqtda ogohlantirishlar beradi."
        },
        // Contact
        contact: {
            title: "Bog'lanish",
            description: "Savollaringiz bormi yoki Aqlli Qurilish haqida ko'proq bilmoqchimisiz? Biz sizdan eshitishni yaxshi ko'ramiz!",
            getInTouch: "Bog'lanish",
            email: "Email",
            phone: "Telefon",
            address: "Manzil",
            location: "Rishtan, Farg'ona viloyati, O'zbekiston",
            sendMessage: "Xabar yuborish",
            fullName: "To'liq ism",
            fullNamePlaceholder: "To'liq ismingizni kiriting",
            emailPlaceholder: "your.email@example.com",
            message: "Xabar",
            messagePlaceholder: "Xabaringizni bu yerga yozing...",
            sendBtn: "Xabar yuborish",
            success: "Aqlli Qurilish bilan bog'langaningiz uchun rahmat. Tez orada siz bilan bog'lanamiz.",
            fillAllFields: "Iltimos, barcha maydonlarni to'ldiring.",
            invalidEmail: "Iltimos, to'g'ri email manzilini kiriting."
        },
        // Alerts & Messages
        alerts: {
            fillFieldsCorrectly: "Iltimos, barcha maydonlarni to'g'ri to'ldiring.",
            projectAdded: "Loyiha muvaffaqiyatli qo'shildi!",
            materialAdded: "Material muvaffaqiyatli qo'shildi!",
            safetyAlertGenerated: "Xavfsizlik ogohlantirishi yaratildi"
        },
        // Common
        common: {
            units: "birlik",
            location: "Joylashuv"
        }
    },
    en: {
        // Navigation
        nav: {
            dashboard: "Dashboard",
            projects: "Projects",
            materials: "Materials",
            aiPlanning: "AI Planning",
            safety: "Safety",
            about: "About Us",
            contact: "Contact"
        },
        // Logo
        logo: {
            subtitle: "Smart Construction Management"
        },
        // Dashboard
        dashboard: {
            title: "Dashboard Overview",
            totalProjects: "Total Projects",
            totalBudget: "Total Budget",
            activeProjects: "Active Projects",
            safetyAlerts: "Safety Alerts",
            recentProjects: "Recent Projects",
            noProjects: "No projects yet. Add a project to get started."
        },
        // Projects
        projects: {
            title: "Project Management",
            addNew: "Add New Project",
            projectName: "Project Name",
            projectNamePlaceholder: "e.g., Office Building A",
            budget: "Budget ($)",
            budgetPlaceholder: "50000",
            deadline: "Deadline",
            status: "Status",
            statusPlanning: "Planning",
            statusActive: "Active",
            statusOnHold: "On Hold",
            statusCompleted: "Completed",
            addProject: "Add Project",
            allProjects: "All Projects",
            noProjectsYet: "No projects added yet. Fill out the form above to add one.",
            delete: "Delete",
            deleteConfirm: "Are you sure you want to delete this project?",
            budgetLabel: "Budget",
            deadlineLabel: "Deadline"
        },
        // Materials
        materials: {
            title: "Material Management",
            addMaterial: "Add Material",
            materialName: "Material Name",
            materialNamePlaceholder: "e.g., Cement, Steel Bars",
            quantity: "Quantity",
            quantityPlaceholder: "100",
            pricePerUnit: "Price per Unit ($)",
            pricePlaceholder: "25.50",
            addMaterialBtn: "Add Material",
            inventory: "Material Inventory",
            noMaterialsYet: "No materials added yet. Fill out the form above to add one.",
            lowStock: "⚠️ Low Stock",
            quantityLabel: "Quantity",
            priceLabel: "Price",
            totalValue: "Total Value"
        },
        // AI Planning
        aiPlanning: {
            title: "AI Project Planning",
            description: "Get AI-powered suggestions for your projects",
            analyze: "🤖 Analyze Project",
            suggestions: "AI Suggestions",
            analyzing: "Analyzing projects..."
        },
        // Safety
        safety: {
            title: "Safety Monitoring",
            description: "Monitor and simulate safety alerts",
            simulateAlert: "⚠️ Simulate Safety Alert",
            recentAlerts: "Recent Safety Alerts",
            noAlerts: "No safety alerts yet."
        },
        // About
        about: {
            title: "About Aqlli Qurilish",
            whatIs: "What is Aqlli Qurilish?",
            description: "Aqlli Qurilish (Smart Construction) is an innovative construction management platform that leverages artificial intelligence and modern technology to revolutionize the construction industry. We provide intelligent solutions for project planning, material optimization, and safety monitoring to help construction companies work smarter, faster, and safer.",
            mission: "Our Mission",
            missionText: "To transform the construction industry by providing AI-powered tools that enhance productivity, reduce costs, improve safety standards, and enable smarter decision-making throughout the construction lifecycle. We aim to bridge the gap between traditional construction practices and cutting-edge technology.",
            vision: "Our Vision",
            visionText: "To become the leading smart construction management platform, recognized globally for innovation and excellence. We envision a future where every construction project benefits from intelligent automation, predictive analytics, and real-time insights, resulting in safer worksites, reduced waste, and superior project outcomes.",
            aiPowers: "How AI Powers Construction",
            aiDescription: "Our platform utilizes artificial intelligence in multiple ways to enhance construction management:",
            projectPlanning: "Project Planning",
            projectPlanningDesc: "AI algorithms analyze project requirements, timelines, and resource availability to generate optimal project plans.",
            materialOptimization: "Material Optimization",
            materialOptimizationDesc: "Intelligent material management systems track inventory levels and predict material needs based on project progress.",
            safetyMonitoring: "Safety Monitoring",
            safetyMonitoringDesc: "Advanced safety monitoring uses pattern recognition to identify potential hazards and provide real-time alerts."
        },
        // Contact
        contact: {
            title: "Contact Us",
            description: "Have questions or want to learn more about Aqlli Qurilish? We'd love to hear from you!",
            getInTouch: "Get in Touch",
            email: "Email",
            phone: "Phone",
            address: "Address",
            location: "Rishtan, Fergana Region, Uzbekistan",
            sendMessage: "Send us a Message",
            fullName: "Full Name",
            fullNamePlaceholder: "Enter your full name",
            emailPlaceholder: "your.email@example.com",
            message: "Message",
            messagePlaceholder: "Enter your message here...",
            sendBtn: "Send Message",
            success: "Thank you for contacting Aqlli Qurilish. We will get back to you soon.",
            fillAllFields: "Please fill in all fields.",
            invalidEmail: "Please enter a valid email address."
        },
        // Alerts & Messages
        alerts: {
            fillFieldsCorrectly: "Please fill in all fields correctly.",
            projectAdded: "Project added successfully!",
            materialAdded: "Material added successfully!",
            safetyAlertGenerated: "Safety Alert Generated"
        },
        // Common
        common: {
            units: "units",
            location: "Location"
        }
    },
    ru: {
        // Navigation
        nav: {
            dashboard: "Панель управления",
            projects: "Проекты",
            materials: "Материалы",
            aiPlanning: "AI Планирование",
            safety: "Безопасность",
            about: "О нас",
            contact: "Контакты"
        },
        // Logo
        logo: {
            subtitle: "Умное управление строительством"
        },
        // Dashboard
        dashboard: {
            title: "Обзор панели",
            totalProjects: "Всего проектов",
            totalBudget: "Общий бюджет",
            activeProjects: "Активные проекты",
            safetyAlerts: "Оповещения безопасности",
            recentProjects: "Недавние проекты",
            noProjects: "Проектов пока нет. Добавьте проект для начала."
        },
        // Projects
        projects: {
            title: "Управление проектами",
            addNew: "Добавить новый проект",
            projectName: "Название проекта",
            projectNamePlaceholder: "напр., Офисное здание A",
            budget: "Бюджет ($)",
            budgetPlaceholder: "50000",
            deadline: "Срок",
            status: "Статус",
            statusPlanning: "Планирование",
            statusActive: "Активный",
            statusOnHold: "Приостановлен",
            statusCompleted: "Завершен",
            addProject: "Добавить проект",
            allProjects: "Все проекты",
            noProjectsYet: "Проектов пока не добавлено. Заполните форму выше.",
            delete: "Удалить",
            deleteConfirm: "Вы уверены, что хотите удалить этот проект?",
            budgetLabel: "Бюджет",
            deadlineLabel: "Срок"
        },
        // Materials
        materials: {
            title: "Управление материалами",
            addMaterial: "Добавить материал",
            materialName: "Название материала",
            materialNamePlaceholder: "напр., Цемент, Стальные прутья",
            quantity: "Количество",
            quantityPlaceholder: "100",
            pricePerUnit: "Цена за единицу ($)",
            pricePlaceholder: "25.50",
            addMaterialBtn: "Добавить материал",
            inventory: "Склад материалов",
            noMaterialsYet: "Материалы пока не добавлены. Заполните форму выше.",
            lowStock: "⚠️ Низкий запас",
            quantityLabel: "Количество",
            priceLabel: "Цена",
            totalValue: "Общая стоимость"
        },
        // AI Planning
        aiPlanning: {
            title: "AI планирование проектов",
            description: "Получите предложения на основе ИИ для ваших проектов",
            analyze: "🤖 Анализировать проект",
            suggestions: "Предложения ИИ",
            analyzing: "Анализ проектов..."
        },
        // Safety
        safety: {
            title: "Мониторинг безопасности",
            description: "Мониторинг и симуляция оповещений безопасности",
            simulateAlert: "⚠️ Симулировать оповещение безопасности",
            recentAlerts: "Недавние оповещения безопасности",
            noAlerts: "Оповещений безопасности пока нет."
        },
        // About
        about: {
            title: "О Aqlli Qurilish",
            whatIs: "Что такое Aqlli Qurilish?",
            description: "Aqlli Qurilish (Умное строительство) - это инновационная платформа управления строительством, которая использует искусственный интеллект и современные технологии для революции в строительной отрасли. Мы предоставляем интеллектуальные решения для планирования проектов, оптимизации материалов и мониторинга безопасности.",
            mission: "Наша миссия",
            missionText: "Преобразовать строительную отрасль, предоставляя инструменты на основе ИИ, которые повышают производительность, снижают затраты, улучшают стандарты безопасности и обеспечивают более разумное принятие решений на протяжении всего жизненного цикла строительства.",
            vision: "Наше видение",
            visionText: "Стать ведущей платформой управления умным строительством, признанной во всем мире за инновации и совершенство. Мы представляем будущее, где каждый строительный проект выигрывает от интеллектуальной автоматизации, прогнозной аналитики и данных в реальном времени.",
            aiPowers: "Как ИИ поддерживает строительство",
            aiDescription: "Наша платформа использует искусственный интеллект различными способами для улучшения управления строительством:",
            projectPlanning: "Планирование проектов",
            projectPlanningDesc: "Алгоритмы ИИ анализируют требования проекта, сроки и доступность ресурсов для создания оптимальных планов проекта.",
            materialOptimization: "Оптимизация материалов",
            materialOptimizationDesc: "Интеллектуальные системы управления материалами отслеживают уровни запасов и предсказывают потребности в материалах на основе прогресса проекта.",
            safetyMonitoring: "Мониторинг безопасности",
            safetyMonitoringDesc: "Продвинутый мониторинг безопасности использует распознавание образов для выявления потенциальных опасностей и предоставления оповещений в реальном времени."
        },
        // Contact
        contact: {
            title: "Свяжитесь с нами",
            description: "Есть вопросы или хотите узнать больше о Aqlli Qurilish? Мы будем рады услышать от вас!",
            getInTouch: "Связаться",
            email: "Email",
            phone: "Телефон",
            address: "Адрес",
            location: "Риштан, Ферганская область, Узбекистан",
            sendMessage: "Отправить сообщение",
            fullName: "Полное имя",
            fullNamePlaceholder: "Введите ваше полное имя",
            emailPlaceholder: "your.email@example.com",
            message: "Сообщение",
            messagePlaceholder: "Введите ваше сообщение здесь...",
            sendBtn: "Отправить сообщение",
            success: "Спасибо за обращение в Aqlli Qurilish. Мы свяжемся с вами в ближайшее время.",
            fillAllFields: "Пожалуйста, заполните все поля.",
            invalidEmail: "Пожалуйста, введите действительный адрес электронной почты."
        },
        // Alerts & Messages
        alerts: {
            fillFieldsCorrectly: "Пожалуйста, заполните все поля правильно.",
            projectAdded: "Проект успешно добавлен!",
            materialAdded: "Материал успешно добавлен!",
            safetyAlertGenerated: "Оповещение безопасности создано"
        },
        // Common
        common: {
            units: "единиц",
            location: "Местоположение"
        }
    }
};

// Current language (default: Uzbek)
let currentLanguage = 'uz';

/**
 * Get translation by key path (e.g., 'nav.dashboard')
 */
function t(key) {
    const keys = key.split('.');
    let value = translations[currentLanguage];
    
    for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
            value = value[k];
        } else {
            console.warn(`Translation key not found: ${key}`);
            return key;
        }
    }
    
    return value || key;
}

/**
 * Initialize translation system and apply translations
 */
function applyTranslations() {
    // Update all elements with data-i18n attribute (excluding option elements)
    document.querySelectorAll('[data-i18n]:not(option)').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = t(key);
    });
    
    // Update option elements separately (they need special handling)
    // Note: Options are handled via data-i18n attribute and will be updated here
    document.querySelectorAll('option[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (key) {
            element.textContent = t(key);
        }
    });
    
    // Update all elements with data-i18n-placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = t(key);
    });
    
    // Update all elements with data-i18n-title attribute
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        element.title = t(key);
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
    
    // Update page title
    document.title = `Aqlli Qurilish - ${t('logo.subtitle')}`;
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLanguage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/**
 * Switch language
 */
function switchLanguage(lang) {
    if (translations[lang]) {
        currentLanguage = lang;
        localStorage.setItem('aqlliQurilishLanguage', lang);
        applyTranslations();
        
        // Re-render dynamic content that depends on translations
        if (state.projects.length > 0) {
            renderProjects();
            updateDashboard();
        }
        if (state.materials.length > 0) {
            renderMaterials();
        }
        if (state.safetyAlerts.length > 0) {
            renderSafetyAlerts();
        }
    }
}

/**
 * Load language from localStorage or set default
 */
function loadLanguage() {
    const savedLang = localStorage.getItem('aqlliQurilishLanguage');
    if (savedLang && translations[savedLang]) {
        currentLanguage = savedLang;
    } else {
        currentLanguage = 'uz'; // Default to Uzbek
    }
    applyTranslations();
}

// ============================================
// Application State Management
// ============================================

let state = {
    projects: [],
    materials: [],
    safetyAlerts: []
};

// Low quantity threshold for materials (items below this will be highlighted)
const LOW_QUANTITY_THRESHOLD = 50;

// ============================================
// DOM Elements
// ============================================

const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

// Dashboard elements
const totalProjectsEl = document.getElementById('total-projects');
const totalBudgetEl = document.getElementById('total-budget');
const activeProjectsEl = document.getElementById('active-projects');
const safetyAlertsEl = document.getElementById('safety-alerts');
const recentProjectsListEl = document.getElementById('recent-projects-list');

// Form elements
const projectForm = document.getElementById('project-form');
const materialForm = document.getElementById('material-form');
const projectsListEl = document.getElementById('projects-list');
const materialsListEl = document.getElementById('materials-list');

// AI Planning elements
const analyzeBtn = document.getElementById('analyze-btn');
const aiSuggestionsEl = document.getElementById('ai-suggestions');
const aiContentEl = document.getElementById('ai-content');

// Safety elements
const simulateSafetyBtn = document.getElementById('simulate-safety-btn');
const safetyAlertsContentEl = document.getElementById('safety-alerts-content');

// Contact form elements (will be initialized in init function)
let contactForm = null;

// ============================================
// Navigation System
// ============================================

/**
 * Handle navigation between sections with smooth scrolling
 */
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetSection = btn.getAttribute('data-section');
        
        // Update active nav button
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Show target section
        sections.forEach(s => s.classList.remove('active'));
        const targetElement = document.getElementById(targetSection);
        if (targetElement) {
            targetElement.classList.add('active');
            
            // Smooth scroll to top of main content area
            setTimeout(() => {
                const mainContent = document.querySelector('.main-content');
                if (mainContent) {
                    mainContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        }
    });
});

// ============================================
// Dashboard Functions
// ============================================

/**
 * Update dashboard statistics
 */
function updateDashboard() {
    // Calculate statistics
    const totalProjects = state.projects.length;
    const totalBudget = state.projects.reduce((sum, project) => sum + project.budget, 0);
    const activeProjects = state.projects.filter(p => p.status === 'active').length;
    const safetyAlertsCount = state.safetyAlerts.length;
    
    // Update DOM
    totalProjectsEl.textContent = totalProjects;
    totalBudgetEl.textContent = `$${totalBudget.toLocaleString()}`;
    activeProjectsEl.textContent = activeProjects;
    safetyAlertsEl.textContent = safetyAlertsCount;
    
    // Update recent projects
    updateRecentProjects();
}

/**
 * Display recent projects in dashboard
 */
function updateRecentProjects() {
    if (state.projects.length === 0) {
        recentProjectsListEl.innerHTML = `<p class="empty-state">${t('dashboard.noProjects')}</p>`;
        return;
    }
    
    // Status translations
    const statusTranslations = {
        'planning': t('projects.statusPlanning'),
        'active': t('projects.statusActive'),
        'on-hold': t('projects.statusOnHold'),
        'completed': t('projects.statusCompleted')
    };
    
    // Get last 5 projects
    const recentProjects = state.projects.slice(-5).reverse();
    
    recentProjectsListEl.innerHTML = recentProjects.map(project => `
        <div class="project-item">
            <div class="item-info">
                <h4>${escapeHtml(project.name)}</h4>
                <p>${t('projects.budgetLabel')}: $${project.budget.toLocaleString()} | ${t('projects.deadlineLabel')}: ${formatDate(project.deadline)}</p>
            </div>
            <span class="item-badge badge-${project.status}">${statusTranslations[project.status] || project.status}</span>
        </div>
    `).join('');
}

// ============================================
// Project Management Functions
// ============================================

/**
 * Handle project form submission
 */
projectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('project-name').value.trim();
    const budget = parseFloat(document.getElementById('project-budget').value);
    const deadline = document.getElementById('project-deadline').value;
    const status = document.getElementById('project-status').value;
    
    // Validate inputs
    if (!name || budget <= 0 || !deadline) {
        alert(t('alerts.fillFieldsCorrectly'));
        return;
    }
    
    // Create project object
    const project = {
        id: Date.now(), // Simple ID generation
        name,
        budget,
        deadline,
        status,
        createdAt: new Date().toISOString()
    };
    
    // Add to state
    state.projects.push(project);
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Update UI
    renderProjects();
    updateDashboard();
    
    // Reset form
    projectForm.reset();
    
    // Show success message
    alert(t('alerts.projectAdded'));
});

/**
 * Render all projects
 */
function renderProjects() {
    if (state.projects.length === 0) {
        projectsListEl.innerHTML = `<p class="empty-state">${t('projects.noProjectsYet')}</p>`;
        return;
    }
    
    // Status translations
    const statusTranslations = {
        'planning': t('projects.statusPlanning'),
        'active': t('projects.statusActive'),
        'on-hold': t('projects.statusOnHold'),
        'completed': t('projects.statusCompleted')
    };
    
    // Sort projects by creation date (newest first)
    const sortedProjects = [...state.projects].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    projectsListEl.innerHTML = sortedProjects.map(project => `
        <div class="project-item">
            <div class="item-info">
                <h4>${escapeHtml(project.name)}</h4>
                <p>${t('projects.budgetLabel')}: $${project.budget.toLocaleString()} | ${t('projects.deadlineLabel')}: ${formatDate(project.deadline)}</p>
            </div>
            <div class="item-actions">
                <span class="item-badge badge-${project.status}">${statusTranslations[project.status] || project.status}</span>
                <button class="btn btn-danger btn-small" onclick="deleteProject(${project.id})">${t('projects.delete')}</button>
            </div>
        </div>
    `).join('');
}

/**
 * Delete a project
 */
function deleteProject(projectId) {
    if (confirm(t('projects.deleteConfirm'))) {
        state.projects = state.projects.filter(p => p.id !== projectId);
        saveToLocalStorage();
        renderProjects();
        updateDashboard();
    }
}

// Make deleteProject available globally for onclick handlers
window.deleteProject = deleteProject;

// ============================================
// Material Management Functions
// ============================================

/**
 * Handle material form submission
 */
materialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('material-name').value.trim();
    const quantity = parseFloat(document.getElementById('material-quantity').value);
    const price = parseFloat(document.getElementById('material-price').value);
    
    // Validate inputs
    if (!name || quantity < 0 || price < 0) {
        alert(t('alerts.fillFieldsCorrectly'));
        return;
    }
    
    // Check if material already exists
    const existingMaterial = state.materials.find(m => m.name.toLowerCase() === name.toLowerCase());
    
    if (existingMaterial) {
        // Update existing material
        existingMaterial.quantity += quantity;
        existingMaterial.price = price; // Update price
    } else {
        // Create new material object
        const material = {
            id: Date.now(),
            name,
            quantity,
            price,
            createdAt: new Date().toISOString()
        };
        state.materials.push(material);
    }
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Update UI
    renderMaterials();
    
    // Reset form
    materialForm.reset();
    
    // Show success message
    alert(t('alerts.materialAdded'));
});

/**
 * Render all materials
 */
function renderMaterials() {
    if (state.materials.length === 0) {
        materialsListEl.innerHTML = `<p class="empty-state">${t('materials.noMaterialsYet')}</p>`;
        return;
    }
    
    // Sort materials by name
    const sortedMaterials = [...state.materials].sort((a, b) => a.name.localeCompare(b.name));
    
    materialsListEl.innerHTML = sortedMaterials.map(material => {
        const isLowQuantity = material.quantity < LOW_QUANTITY_THRESHOLD;
        const totalValue = material.quantity * material.price;
        
        return `
            <div class="material-item ${isLowQuantity ? 'low-quantity' : ''}">
                <div class="item-info">
                    <h4>${escapeHtml(material.name)}</h4>
                    <p>
                        ${t('materials.quantityLabel')}: ${material.quantity.toLocaleString()} ${t('common.units')} | 
                        ${t('materials.priceLabel')}: $${material.price.toFixed(2)}/${t('common.units')} | 
                        ${t('materials.totalValue')}: $${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                </div>
                <div class="item-actions">
                    ${isLowQuantity ? `<span class="low-quantity-badge">${t('materials.lowStock')}</span>` : ''}
                    <button class="btn btn-danger btn-small" onclick="deleteMaterial(${material.id})">${t('projects.delete')}</button>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Delete a material
 */
function deleteMaterial(materialId) {
    // Note: Delete confirmation message - using generic delete message for materials
    if (confirm(t('projects.deleteConfirm'))) {
        state.materials = state.materials.filter(m => m.id !== materialId);
        saveToLocalStorage();
        renderMaterials();
    }
}

// Make deleteMaterial available globally for onclick handlers
window.deleteMaterial = deleteMaterial;

// ============================================
// AI Planning Simulation
// ============================================

/**
 * AI suggestions templates
 */
const aiSuggestions = [
    {
        title: "Resource Optimization",
        description: "Based on current project timeline, consider reallocating 15% of resources from Project A to Project B to meet the deadline efficiently."
    },
    {
        title: "Cost Reduction Opportunity",
        description: "Bulk purchasing of cement and steel for all active projects could save approximately 8-12% on material costs."
    },
    {
        title: "Schedule Adjustment",
        description: "Project deadline is approaching. Recommendation: Add 2 additional workers or extend deadline by 5 days to ensure quality."
    },
    {
        title: "Weather Consideration",
        description: "Upcoming weather forecast suggests potential delays. Consider indoor work or weather-protected tasks for the next week."
    },
    {
        title: "Material Inventory Alert",
        description: "Several materials are running low. Proactive ordering now can prevent project delays and potential price increases."
    }
];

/**
 * Handle AI analyze button click
 */
analyzeBtn.addEventListener('click', () => {
    // Show loading state
    aiContentEl.innerHTML = `<p>${t('aiPlanning.analyzing')}</p>`;
    aiSuggestionsEl.classList.remove('hidden');
    
    // Simulate AI processing delay
    setTimeout(() => {
        // Generate random suggestions (2-3 items)
        const numSuggestions = Math.floor(Math.random() * 2) + 2; // 2 or 3
        const selectedSuggestions = [];
        
        // Randomly select suggestions
        for (let i = 0; i < numSuggestions; i++) {
            const randomIndex = Math.floor(Math.random() * aiSuggestions.length);
            const suggestion = aiSuggestions[randomIndex];
            if (!selectedSuggestions.find(s => s.title === suggestion.title)) {
                selectedSuggestions.push(suggestion);
            } else {
                i--; // Try again if duplicate
            }
        }
        
        // Add project-specific suggestions if projects exist
        if (state.projects.length > 0) {
            const activeProjects = state.projects.filter(p => p.status === 'active');
            if (activeProjects.length > 0) {
                const randomProject = activeProjects[Math.floor(Math.random() * activeProjects.length)];
                selectedSuggestions.push({
                    title: `Focus: ${randomProject.name}`,
                    description: `This project has a budget of $${randomProject.budget.toLocaleString()} and is currently active. Monitor progress closely to ensure deadline is met.`
                });
            }
        }
        
        // Add material-related suggestion if materials exist
        const lowQuantityMaterials = state.materials.filter(m => m.quantity < LOW_QUANTITY_THRESHOLD);
        if (lowQuantityMaterials.length > 0) {
            selectedSuggestions.push({
                title: "Material Replenishment Needed",
                description: `${lowQuantityMaterials.length} material(s) have low stock levels. Consider ordering soon to avoid project delays.`
            });
        }
        
        // Render suggestions
        aiContentEl.innerHTML = selectedSuggestions.map(suggestion => `
            <div class="suggestion-item">
                <h4>${escapeHtml(suggestion.title)}</h4>
                <p>${escapeHtml(suggestion.description)}</p>
            </div>
        `).join('');
    }, 1500); // 1.5 second delay to simulate processing
});

// ============================================
// Safety Monitoring Simulation
// ============================================

/**
 * Safety alert templates
 */
const safetyAlertTemplates = [
    {
        type: 'warning',
        title: 'Equipment Inspection Due',
        message: 'Crane inspection is overdue by 3 days. Schedule maintenance before next use.',
        location: 'Construction Site A'
    },
    {
        type: 'critical',
        title: 'Safety Protocol Violation',
        message: 'Hard hat compliance check needed. Several workers observed without proper PPE.',
        location: 'Site B - Floor 3'
    },
    {
        type: 'warning',
        title: 'Weather Alert',
        message: 'High wind conditions expected. Secure loose materials and equipment.',
        location: 'All Sites'
    },
    {
        type: 'critical',
        title: 'Fire Safety Check Required',
        message: 'Fire extinguisher inspection due. Ensure all units are properly maintained.',
        location: 'Warehouse & Site Offices'
    },
    {
        type: 'warning',
        title: 'Material Storage Issue',
        message: 'Materials blocking emergency exits. Relocate immediately to maintain safety compliance.',
        location: 'Site C'
    }
];

/**
 * Handle safety alert simulation
 */
simulateSafetyBtn.addEventListener('click', () => {
    // Randomly select an alert template
    const randomTemplate = safetyAlertTemplates[Math.floor(Math.random() * safetyAlertTemplates.length)];
    
    // Create alert object
    const safetyAlert = {
        id: Date.now(),
        type: randomTemplate.type,
        title: randomTemplate.title,
        message: randomTemplate.message,
        location: randomTemplate.location,
        timestamp: new Date().toISOString()
    };
    
    // Add to state
    state.safetyAlerts.unshift(safetyAlert); // Add to beginning
    
    // Keep only last 10 alerts
    if (state.safetyAlerts.length > 10) {
        state.safetyAlerts = state.safetyAlerts.slice(0, 10);
    }
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Update UI
    renderSafetyAlerts();
    updateDashboard();
    
    // Show notification
    alert(`${t('alerts.safetyAlertGenerated')}: ${safetyAlert.title}`);
});

/**
 * Render safety alerts
 */
function renderSafetyAlerts() {
    if (state.safetyAlerts.length === 0) {
        safetyAlertsContentEl.innerHTML = `<p class="empty-state">${t('safety.noAlerts')}</p>`;
        return;
    }
    
    safetyAlertsContentEl.innerHTML = state.safetyAlerts.map(alert => `
        <div class="alert-item ${alert.type === 'critical' ? 'critical' : ''}">
            <div class="alert-content">
                <h4>${escapeHtml(alert.title)}</h4>
                <p>${escapeHtml(alert.message)}</p>
                <p class="alert-time">${t('common.location')}: ${escapeHtml(alert.location)} | ${formatDateTime(alert.timestamp)}</p>
            </div>
        </div>
    `).join('');
}

// ============================================
// Utility Functions
// ============================================

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Format date for display
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

/**
 * Format date and time for display
 */
function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Load data from localStorage (if available)
 */
function loadFromLocalStorage() {
    try {
        const savedData = localStorage.getItem('aqlliQurilishData');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            state.projects = parsed.projects || [];
            state.materials = parsed.materials || [];
            state.safetyAlerts = parsed.safetyAlerts || [];
        }
    } catch (e) {
        console.error('Error loading from localStorage:', e);
    }
}

/**
 * Save data to localStorage
 */
function saveToLocalStorage() {
    try {
        localStorage.setItem('aqlliQurilishData', JSON.stringify(state));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

// ============================================
// Contact Form Functions
// ============================================

/**
 * Handle contact form submission (demo - no backend)
 */
function setupContactForm() {
    contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            
            // Validate inputs
            if (!name || !email || !message) {
                alert(t('contact.fillAllFields'));
                return;
            }
            
            // Validate email format (simple check)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert(t('contact.invalidEmail'));
                return;
            }
            
            // Simulate form submission
            // In a real application, this would send data to a server
            alert(t('contact.success'));
            
            // Reset form
            contactForm.reset();
        });
    }
}

/**
 * Initialize application
 */
function init() {
    // Load language first
    loadLanguage();
    
    // Load saved data
    loadFromLocalStorage();
    
    // Initialize UI
    renderProjects();
    renderMaterials();
    renderSafetyAlerts();
    updateDashboard();
    
    // Set default date to today for deadline input
    const today = new Date().toISOString().split('T')[0];
    const deadlineInput = document.getElementById('project-deadline');
    if (deadlineInput) {
        deadlineInput.setAttribute('min', today);
    }
    
    // Setup contact form
    setupContactForm();
    
    // Setup language switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            switchLanguage(lang);
        });
    });
    
    // Set up interval to save state periodically
    setInterval(saveToLocalStorage, 30000); // Save every 30 seconds
}

// ============================================
// Initialize Application
// ============================================

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

