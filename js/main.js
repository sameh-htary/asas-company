document.addEventListener('DOMContentLoaded', function() {

    // =========================================================================
    // 1. إعدادات أساسية (شاشة التحميل، الروابط النشطة، شريط التنقل)
    // =========================================================================

    // إخفاء شاشة التحميل
    const loading = document.querySelector('.loading');
    if (loading) {
        setTimeout(() => {
            loading.style.opacity = '0';
            setTimeout(() => loading.style.display = 'none', 500);
        }, 500);
    }

    // تفعيل الروابط النشطة في القائمة
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // تأثير التمرير على شريط التنقل
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. تأثير الظهور عند التمرير (Scroll Reveal)
 
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });


 
    // 3. مؤشر مخصص وتأثير الإضاءة 
 
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    document.body.appendChild(cursorOutline);

    window.addEventListener('mousemove', e => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });

        // تحديث تأثير الإضاءة
        document.body.style.setProperty('--spotlight-x', `${posX}px`);
        document.body.style.setProperty('--spotlight-y', `${posY}px`);
    });

    document.querySelectorAll('a, button, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });


  

    // 5. تأثير الكتابة التلقائية - للصفحة الرئيسية فقط

    if (currentPage === 'index.html') {
        const heroTitle = document.querySelector('.hero h1');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            heroTitle.textContent = '';
            let i = 0;
            const typeWriter = () => {
                if (i < originalText.length) {
                    heroTitle.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 70); // سرعة الكتابة
                }
            };
            setTimeout(typeWriter, 1000); // يبدأ بعد ثانية
        }
    }

   
    // 6. تأثير العد التصاعدي للأرقام (Counter-Up)
    
    const counters = document.querySelectorAll('.counter');
    const countObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText.replace('%', '');
                    const inc = target / 100; // سرعة العد

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc) + (counter.getAttribute('data-target').includes('%') ? '%' : '');
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = counter.getAttribute('data-target');
                    }
                };
                updateCount();
                countObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counter.innerText = '0';
        countObserver.observe(counter);
    });
});

// التعامل مع فورم التقديم (صفحة التوظيف)


document.addEventListener('DOMContentLoaded', function() {
    const applyButtons = document.querySelectorAll('.apply-btn');
    const jobTitleInput = document.getElementById('selected-job');
    const departmentInput = document.getElementById('selected-department');
    const departmentSelect = document.getElementById('department');
    
    applyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // منع السلوك الافتراضي للرابط
            e.preventDefault();
            
            // الحصول على بيانات الوظيفة من الزر
            const jobTitle = this.getAttribute('data-job');
            const jobDepartment = this.getAttribute('data-department');
            
            // تعبئة بيانات الوظيفة في الفورم
            jobTitleInput.value = jobTitle;
            departmentInput.value = jobDepartment;
            
            // تعيين القيمة المختارة في القائمة المنسدلة
            if (jobDepartment) {
                departmentSelect.value = jobDepartment;
            }
            
            // الانتقال إلى الفورم بسلاسة
            document.getElementById('application-form').scrollIntoView({
                behavior: 'smooth'
            });
            
            // إضافة تأثير بسيط للفت الانتباه
            const formContainer = document.querySelector('.application-form-container');
            formContainer.style.animation = 'none';
            void formContainer.offsetWidth; // Trigger reflow
            formContainer.style.animation = 'fadeInUp 0.5s ease-out';
        });
    });
    
    // معالجة إرسال الفورم
    document.getElementById('jobApplicationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // هنا يمكنك إضافة كود إرسال البيانات إلى الخادم
        alert('تم استلام طلبك بنجاح! سنتواصل معك قريبًا.');
        this.reset();
    });
});
