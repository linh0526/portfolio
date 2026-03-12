// --- Smooth Reveal on Scroll ---
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // If the intersecting element contains counters, start counter animation
            if (entry.target.classList.contains('stats')) {
                startCounters();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => observer.observe(section));

// --- Counter Animation ---
function startCounters() {
    const counters = document.querySelectorAll('.stat-num.counter');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 200; // Lower is faster
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// --- Navigation Highlight ---
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// --- Language Logic ---
const translations = {
    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_resume: "Resume",
        nav_work: "Work",
        nav_contact: "Contact",
        btn_hire: "Hire me",
        hero_subtitle: "Web Developer",
        hero_title_prefix: "Hello I'm",
        hero_desc: "Transforming code into experiences. Specializing in building modern full-stack applications with the philosophy: Minimalist design - Optimized performance.",
        btn_download_cv: "DOWNLOAD CV",
        stat_years: "Years of<br>Experience",
        stat_projects: "Projects<br>Completed",
        stat_projects_count: "12",
        stat_tech: "Technologies<br>mastered",
        stat_commits: "Code<br>commits",
        services_title: "Services",
        services_soon: "Coming Soon..",
        work_title: "My Projects",
        work_subtitle: "Below are some featured projects I've built, combining modern technology with optimal user experience.",
        project_category_zeroom: "Real Estate Platform",
        project_title_zeroom: "zeRoom",
        project_desc_zeroom: "Smart room-finding platform with interactive maps. Helps users easily search and filter by budget and geographic location intuitively.",
        btn_live_demo: "Live Demo",
        btn_github: "GitHub",
        project_category_battleship: "Online Strategy Game",
        project_title_battleship: "Battleship Command",
        project_desc_battleship: "A strategic naval combat game with a futuristic sci-fi aesthetic. Features real-time PvP, AI training modes, and global leadboards.",
        footer_rights: "All Rights Reserved."
    },
    vi: {
        nav_home: "Trang chủ",
        nav_services: "Dịch vụ",
        nav_resume: "Hồ sơ",
        nav_work: "Dự án",
        nav_contact: "Liên hệ",
        btn_hire: "Tuyển tôi",
        hero_subtitle: "Lập trình viên Web",
        hero_title_prefix: "Xin chào, mình là",
        hero_desc: "Biến mã nguồn thành trải nghiệm. Chuyên thiết kế và phát triển các ứng dụng hiện đại với triết lý: Thiết kế tối giản - Hiệu suất tối đa.",
        btn_download_cv: "TẢI CV",
        stat_years: "Năm<br>Kinh nghiệm",
        stat_projects: "Dự án<br>Hoàn thành",
        stat_projects_count: "12",
        stat_tech: "Công nghệ<br>Làm chủ",
        stat_commits: "Lần<br>Commit code",
        services_title: "Dịch vụ",
        services_soon: "Sắp ra mắt..",
        work_title: "Dự án của tôi",
        work_subtitle: "Dưới đây là một số dự án tiêu biểu tôi đã thực hiện, kết hợp giữa công nghệ hiện đại và trải nghiệm người dùng tối ưu.",
        project_category_zeroom: "Nền tảng Bất động sản",
        project_title_zeroom: "zeRoom",
        project_desc_zeroom: "Nền tảng tìm kiếm phòng trọ thông minh với bản đồ tương tác. Giúp người dùng dễ dàng tìm kiếm, lọc theo ngân sách và vị trí địa lý một cách trực quan.",
        btn_live_demo: "Bản thử",
        btn_github: "GitHub",
        project_category_battleship: "Trò chơi Chiến thuật Trực tuyến",
        project_title_battleship: "Battleship Command",
        project_desc_battleship: "Trò chơi bắn tàu chiến thuật với phong cách khoa học viễn tưởng. Hỗ trợ đấu PvP thời gian thực, luyện tập với AI và bảng xếp hạng toàn cầu.",
        footer_rights: "Bảo lưu mọi quyền."
    }
};

const langToggle = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Update dynamic numbers like stats
    document.querySelectorAll('[data-i18n-target]').forEach(el => {
        const key = el.getAttribute('data-i18n-target');
        if (translations[lang][key]) {
            el.setAttribute('data-target', translations[lang][key]);
            el.innerText = translations[lang][key]; // For static update if needed
        }
    });

    langToggle.innerText = lang === 'en' ? 'VI' : 'EN';
    localStorage.setItem('lang', lang);
}

// Initialize Language
setLanguage(currentLang);

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'vi' : 'en';
    setLanguage(currentLang);
});

// --- Theme Toggle Logic ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const currentTheme = localStorage.getItem('theme') || 'dark';

// Initialize theme
if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    }
});
