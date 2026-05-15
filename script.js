const translations = {
    en: {
        nav_about: "About",
        nav_experience: "Experience",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_contact: "Contact",
        hero_hi: "Hi, I'm",
        hero_name: "Shirin Buribayeva",
        hero_summary: "A specialist in Generative AI, Prompt Engineering, and Frontend Development with strong hands-on experience in building AI-powered systems and modern web applications.",
        btn_work: "View My Work",
        btn_contact: "Contact Me",
        about_title: "About Me",
        about_p1: "Frontend Developer with hands-on experience building responsive and user-friendly web applications. Proficient in HTML, CSS, JavaScript, TypeScript, and React. Able to translate design concepts into clean, maintainable code and collaborate effectively within a team.",
        about_p2: "Currently working as an AI Instructor, teaching Large Language Models (GPT-4o, Claude, Gemini) and advanced prompt engineering techniques. Experienced in creating multimodal AI solutions including text, image, and video generation, as well as automating business processes using AI and no-code tools.",
        exp_title: "Professional Experience",
        exp_ai_inst: "AI Instructor & Prompt Engineering Mentor",
        exp_ai_desc1: "Teaching Large Language Models (GPT-4o, Gemini, Claude) and prompt engineering methodologies (CoT, few-shot).",
        exp_ai_desc2: "Training students in AI video generation (Runway, Pika, Luma AI).",
        exp_ai_desc3: "Providing AI consulting for business automation and workflow optimization.",
        exp_fe_dev: "Frontend Developer",
        exp_fe_desc1: "Developed responsive and scalable web interfaces for internal and client-facing digital products.",
        exp_fe_desc2: "Built reusable frontend components and optimized UI performance across multiple projects.",
        exp_fe_desc3: "Collaborated with designers and backend developers to deliver production-ready web solutions.",
        exp_fe_intern: "Frontend Intern",
        exp_intern_desc1: "Collaborated within a development team to build fully functional, responsive, and modern web applications using React.js.",
        exp_intern_desc2: "Developed core e-commerce functionalities including product listing, category filtering, shopping cart logic, and API integration.",
        exp_intern_desc3: "Contributed to real-world projects such as Geolearning, LinguaBloom, and Nordic University Code Academy platform.",
        exp_fe_inst: "Frontend Instructor",
        exp_inst_meta: "General Secondary School No. 42 | Sep 2024 – May 2025",
        exp_inst_desc1: "Taught frontend development fundamentals to 8th–11th grade students (HTML, CSS, JS, responsive design).",
        exp_inst_desc2: "Prepared lesson materials and mentored students through hands-on web development projects.",
        proj_title: "Key Projects & Achievements",
        proj_ai_pipe_title: "AI Multimodal Content Pipeline",
        proj_ai_pipe_desc: "Developed AI-based advertising and content creation systems for retail and manufacturing businesses. Built product design, video, and animation pipelines using Midjourney, Runway, and ElevenLabs.",
        proj_ai_auto_title: "AI Automation Systems",
        proj_ai_auto_desc: "Created no-code automation systems using Zapier, Make, and Notion AI for business workflows, content generation, and productivity optimization.",
        proj_gemini_title: "Gemini Gems & Custom GPTs",
        proj_gemini_desc: "Developed AI agents and chatbot systems for sales, education, and customer support automation.",
        proj_video_title: "AI Video & Digital Storytelling",
        proj_video_desc: "Produced AI-generated videos and animations with a strong focus on character consistency and brand storytelling.",
        proj_web_title: "Web Platforms",
        proj_web_desc: "Contributed to full-scale educational platforms and web applications. Check them out:",
        skills_title: "Technical Skills",
        skills_fe: "Frontend Development",
        skills_ai: "Prompt Engineering & AI Tools",
        skills_tools: "Automation & Development Tools",
        edu_title: "Education",
        edu_fe_prog: "Frontend Development Program",
        edu_najot: "Najot Ta’lim, Tashkent | 2023 - 2025",
        edu_fe_desc: "Comprehensive program covering React, Redux, Next.js, and TypeScript.",
        edu_prompt_prog: "Prompt Engineering Specialization",
        edu_najot2: "Najot Ta’lim",
        edu_prompt_desc: "LLM management, API integration, and advanced prompt engineering methodologies.",
        edu_ai_prog: "Artificial Intelligence Training",
        edu_itpark: "IT Park Uzbekistan",
        edu_ai_desc: "Generative AI, Machine Learning fundamentals, and hands-on AI automation projects.",
        contact_title: "Get In Touch",
        footer_text: "© 2026 Shirin Buribayeva. Built with creativity and AI."
    },
    uz: {
        nav_about: "Men haqimda",
        nav_experience: "Tajriba",
        nav_projects: "Loyihalar",
        nav_skills: "Ko'nikmalar",
        nav_contact: "Aloqa",
        hero_hi: "Salom, men",
        hero_name: "Shirin Bo'riboyeva",
        hero_summary: "Generativ AI, Prompt Engineering va Frontend Dasturlash bo'yicha mutaxassis. AI asosidagi tizimlar va zamonaviy veb ilovalarni yaratishda kuchli amaliy tajribaga egaman.",
        btn_work: "Mening ishlarim",
        btn_contact: "Bog'lanish",
        about_title: "Men haqimda",
        about_p1: "Responsive va foydalanuvchilar uchun qulay veb ilovalar yaratishda amaliy tajribaga ega Frontend Dasturchiman. HTML, CSS, JavaScript, TypeScript va React texnologiyalarini yaxshi bilaman. Dizayn konsepsiyalarini toza, saqlash oson bo'lgan kodga aylantira olaman va jamoada samarali ishlayman.",
        about_p2: "Hozirda Katta Til Modellari (GPT-4o, Claude, Gemini) va ilg'or prompt engineering usullarini o'rgatuvchi AI Instruktori bo'lib ishlamoqdaman. Matn, rasm va video generatsiyasini o'z ichiga olgan multimodal AI yechimlarini yaratish, shuningdek, AI va no-code vositalari yordamida biznes jarayonlarini avtomatlashtirishda tajribaga egaman.",
        exp_title: "Kasbiy Tajriba",
        exp_ai_inst: "AI Instruktori va Prompt Engineering Mentori",
        exp_ai_desc1: "Katta til modellarini (GPT-4o, Gemini, Claude) va prompt engineering usullarini (CoT, few-shot) o'qitish.",
        exp_ai_desc2: "O'quvchilarni AI yordamida video yaratishga (Runway, Pika, Luma AI) o'rgatish.",
        exp_ai_desc3: "Biznesni avtomatlashtirish va ish oqimini optimallashtirish bo'yicha AI konsalting xizmatlarini ko'rsatish.",
        exp_fe_dev: "Frontend Dasturchi",
        exp_fe_desc1: "Ichki va mijozlar uchun mo'ljallangan raqamli mahsulotlar uchun responsive va kengaytiriladigan veb interfeyslarni ishlab chiqish.",
        exp_fe_desc2: "Qayta ishlatiladigan frontend komponentlarini yaratish va bir nechta loyihalarda UI unumdorligini oshirish.",
        exp_fe_desc3: "Ishlab chiqarishga tayyor veb yechimlarni yetkazib berish uchun dizaynerlar va backend dasturchilar bilan hamkorlik qilish.",
        exp_fe_intern: "Frontend Amaliyotchi",
        exp_intern_desc1: "React.js yordamida to'liq ishlaydigan, responsive va zamonaviy veb ilovalar yaratish uchun dasturchilar jamoasi bilan hamkorlik qilish.",
        exp_intern_desc2: "Mahsulotlar ro'yxati, toifalarni filtrlash, xarid qilish savatchasi mantiqi va API integratsiyasini o'z ichiga olgan asosiy e-tijorat funksiyalarini ishlab chiqish.",
        exp_intern_desc3: "Geolearning, LinguaBloom va Nordic University Code Academy kabi real loyihalarga o'z hissamni qo'shganman.",
        exp_fe_inst: "Frontend Instruktori",
        exp_inst_meta: "42-sonli Umumiy o'rta ta'lim maktabi | Sentabr 2024 – May 2025",
        exp_inst_desc1: "8-11 sinf o'quvchilariga frontend dasturlash asoslarini (HTML, CSS, JS, responsive dizayn) o'rgatish.",
        exp_inst_desc2: "Boshlang'ich dasturchilar uchun dars materiallari va amaliy veb dasturlash loyihalarini tayyorlash.",
        proj_title: "Asosiy Loyihalar va Yutuqlar",
        proj_ai_pipe_title: "AI Multimodal Kontent Tizimi",
        proj_ai_pipe_desc: "Chakana savdo va ishlab chiqarish bizneslari uchun AI asosidagi reklama va kontent yaratish tizimlarini ishlab chiqish. Midjourney, Runway va ElevenLabs yordamida mahsulot dizayni, video va animatsiya tizimlarini yaratish.",
        proj_ai_auto_title: "AI Avtomatlashtirish Tizimlari",
        proj_ai_auto_desc: "Biznes jarayonlari, kontent generatsiyasi va unumdorlikni oshirish uchun Zapier, Make va Notion AI yordamida no-code avtomatlashtirish tizimlarini yaratish.",
        proj_gemini_title: "Gemini Gems & Custom GPTs",
        proj_gemini_desc: "Savdo, ta'lim va mijozlarni qo'llab-quvvatlashni avtomatlashtirish uchun AI agentlari va chatbot tizimlarini ishlab chiqish.",
        proj_video_title: "AI Video va Raqamli Hikoyalar",
        proj_video_desc: "Qahramonlar mosligi va brend hikoyalariga qaratilgan AI yordamida yaratilgan video va animatsiyalar ishlab chiqarish.",
        proj_web_title: "Veb Platformalar",
        proj_web_desc: "Keng ko'lamli ta'lim platformalari va veb ilovalarga hissa qo'shish. Ularni ko'rib chiqing:",
        skills_title: "Texnik Ko'nikmalar",
        skills_fe: "Frontend Dasturlash",
        skills_ai: "Prompt Engineering va AI Vositalari",
        skills_tools: "Avtomatlashtirish va Dasturlash Vositalari",
        edu_title: "Ta'lim",
        edu_fe_prog: "Frontend Dasturlash Kursi",
        edu_najot: "Najot Ta'lim, Toshkent | 2023 - 2025",
        edu_fe_desc: "React, Redux, Next.js va TypeScript texnologiyalarini o'z ichiga olgan to'liq dastur.",
        edu_prompt_prog: "Prompt Engineering Mutaxassisligi",
        edu_najot2: "Najot Ta'lim",
        edu_prompt_desc: "Katta til modellarini boshqarish, API integratsiyasi va ilg'or prompt engineering metodologiyalari.",
        edu_ai_prog: "Sun'iy Intellekt O'quv Dasturi",
        edu_itpark: "IT Park O'zbekiston",
        edu_ai_desc: "Generativ AI, Machine Learning asoslari va amaliy AI avtomatlashtirish loyihalari.",
        contact_title: "Bog'lanish",
        footer_text: "© 2026 Shirin Bo'riboyeva. Kreativlik va AI yordamida yaratildi."
    },
    ru: {
        nav_about: "Обо мне",
        nav_experience: "Опыт",
        nav_projects: "Проекты",
        nav_skills: "Навыки",
        nav_contact: "Контакты",
        hero_hi: "Привет, я",
        hero_name: "Ширин Бурибаева",
        hero_summary: "Специалист по Generative AI, Prompt Engineering и Frontend-разработке с сильным практическим опытом создания AI-систем и современных веб-приложений.",
        btn_work: "Мои работы",
        btn_contact: "Связаться",
        about_title: "Обо мне",
        about_p1: "Frontend-разработчик с практическим опытом создания адаптивных и удобных веб-приложений. Владею HTML, CSS, JavaScript, TypeScript и React. Умею воплощать концепции дизайна в чистый и поддерживаемый код, а также эффективно работать в команде.",
        about_p2: "В настоящее время работаю инструктором по искусственному интеллекту, преподаю большие языковые модели (GPT-4o, Claude, Gemini) и продвинутые методы prompt engineering. Имею опыт создания мультимодальных AI-решений, включая генерацию текста, изображений и видео, а также автоматизации бизнес-процессов с использованием AI и no-code инструментов.",
        exp_title: "Профессиональный Опыт",
        exp_ai_inst: "Инструктор по AI и Ментор по Prompt Engineering",
        exp_ai_desc1: "Преподавание больших языковых моделей (GPT-4o, Gemini, Claude) и методологий prompt engineering (CoT, few-shot).",
        exp_ai_desc2: "Обучение студентов созданию AI-видео (Runway, Pika, Luma AI).",
        exp_ai_desc3: "Оказание консультаций по AI для автоматизации бизнеса и оптимизации рабочих процессов.",
        exp_fe_dev: "Frontend Разработчик",
        exp_fe_desc1: "Разработка адаптивных и масштабируемых веб-интерфейсов для внутренних и клиентских цифровых продуктов.",
        exp_fe_desc2: "Создание переиспользуемых frontend-компонентов и оптимизация производительности UI в нескольких проектах.",
        exp_fe_desc3: "Сотрудничество с дизайнерами и backend-разработчиками для создания готовых к продакшену веб-решений.",
        exp_fe_intern: "Frontend Стажер",
        exp_intern_desc1: "Работа в команде разработчиков над созданием полнофункциональных, адаптивных и современных веб-приложений с использованием React.js.",
        exp_intern_desc2: "Разработка ключевых функций электронной коммерции, включая список товаров, фильтрацию категорий, логику корзины и интеграцию API.",
        exp_intern_desc3: "Вклад в реальные проекты, такие как Geolearning, LinguaBloom и платформа Nordic University Code Academy.",
        exp_fe_inst: "Преподаватель Frontend",
        exp_inst_meta: "Общеобразовательная школа № 42 | Сен 2024 – Май 2025",
        exp_inst_desc1: "Преподавание основ frontend-разработки учащимся 8–11 классов (HTML, CSS, JS, адаптивный дизайн).",
        exp_inst_desc2: "Подготовка учебных материалов и менторство студентов в практических проектах по веб-разработке.",
        proj_title: "Ключевые Проекты и Достижения",
        proj_ai_pipe_title: "AI Мультимодальный Конвейер Контента",
        proj_ai_pipe_desc: "Разработка систем рекламы и создания контента на базе AI для розничного и производственного бизнеса. Создание конвейеров дизайна продуктов, видео и анимации с использованием Midjourney, Runway и ElevenLabs.",
        proj_ai_auto_title: "Системы AI Автоматизации",
        proj_ai_auto_desc: "Создание no-code систем автоматизации с использованием Zapier, Make и Notion AI для бизнес-процессов, генерации контента и оптимизации производительности.",
        proj_gemini_title: "Gemini Gems и Custom GPTs",
        proj_gemini_desc: "Разработка AI-агентов и систем чат-ботов для автоматизации продаж, образования и поддержки клиентов.",
        proj_video_title: "AI Видео и Цифровой Сторителлинг",
        proj_video_desc: "Создание видеороликов и анимаций, сгенерированных AI, с акцентом на согласованность персонажей и бренд-сторителлинг.",
        proj_web_title: "Веб Платформы",
        proj_web_desc: "Вклад в полномасштабные образовательные платформы и веб-приложения. Посмотрите их:",
        skills_title: "Технические Навыки",
        skills_fe: "Frontend Разработка",
        skills_ai: "Prompt Engineering и AI Инструменты",
        skills_tools: "Инструменты Автоматизации и Разработки",
        edu_title: "Образование",
        edu_fe_prog: "Программа Frontend-разработки",
        edu_najot: "Najot Ta'lim, Ташкент | 2023 - 2025",
        edu_fe_desc: "Комплексная программа, охватывающая React, Redux, Next.js и TypeScript.",
        edu_prompt_prog: "Специализация Prompt Engineering",
        edu_najot2: "Najot Ta'lim",
        edu_prompt_desc: "Управление LLM, интеграция API и продвинутые методологии prompt engineering.",
        edu_ai_prog: "Программа Обучения Искусственному Интеллекту",
        edu_itpark: "IT Park Uzbekistan",
        edu_ai_desc: "Основы Generative AI, Machine Learning и практические проекты по AI-автоматизации.",
        contact_title: "Связаться со мной",
        footer_text: "© 2026 Ширин Бурибаева. Создано с креативностью и AI."
    }
};

const localizedRoles = {
    en: ["Frontend Developer", "Prompt Engineer", "AI Instructor"],
    uz: ["Frontend Dasturchi", "Prompt Muhandisi", "AI Instruktori"],
    ru: ["Frontend Разработчик", "Prompt Инженер", "AI Инструктор"]
};

let currentLang = "en";

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Header Scroll Effect ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Typewriter Effect ---
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeWriterTimeout;
    const typewriterElement = document.getElementById('typewriter');
    
    function typeWriter() {
        const roles = localizedRoles[currentLang];
        // safety check if roleIndex exceeds length after language switch
        if (roleIndex >= roles.length) roleIndex = 0; 
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // Pause at the end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Pause before typing next word
        }

        typeWriterTimeout = setTimeout(typeWriter, typeSpeed);
    }

    // Start typewriter
    typeWriterTimeout = setTimeout(typeWriter, 1000);

    // --- Language Switcher ---
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
            // Update active button
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    function setLanguage(lang) {
        currentLang = lang;
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        // reset typewriter to avoid glitching halfway through a word
        clearTimeout(typeWriterTimeout);
        charIndex = 0;
        isDeleting = false;
        roleIndex = 0;
        typewriterElement.textContent = "";
        typeWriter();
    }

    // --- Theme Toggle ---
    const themeBtn = document.getElementById('theme-btn');
    const themeIcon = themeBtn.querySelector('.theme-icon');
    
    // Check local storage for theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.className = 'theme-icon bx bx-moon';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeIcon.className = 'theme-icon bx bx-moon';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'theme-icon bx bx-sun';
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once revealed
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Trigger reveal for elements already in view on load
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

});
