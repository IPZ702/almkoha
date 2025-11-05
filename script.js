document.addEventListener('DOMContentLoaded', function () {
    // --------------------------------------
    // 1. وظيفة القائمة المنسدلة (Mobile Menu)
    // --------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.getElementById('main-menu');
    
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function () {
            navList.classList.toggle('open');

            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // --------------------------------------
    // 2. وظيفة Slider الشراكات (Pure JS)
    // --------------------------------------
    const container = document.querySelector('.partnership-container');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    if (container) {
        // العرض المطلوب لتمرير شريحة واحدة (عرض الشريحة 250px + المسافة 30px)
        const scrollAmount = 280; 

        // دالة التمرير
        const scrollSlider = (direction) => {
            const currentScroll = container.scrollLeft;
            let targetScroll;

            if (direction === 'next') {
                targetScroll = currentScroll + scrollAmount;
                // إذا وصلنا للنهاية، ارجع للبداية لعمل حلقة (Loop)
                if (targetScroll >= container.scrollWidth - container.clientWidth) {
                    targetScroll = 0; 
                }
            } else { // 'prev'
                targetScroll = currentScroll - scrollAmount;
                // إذا وصلنا للبداية، اذهب للنهاية لعمل حلقة (Loop)
                if (targetScroll < 0) {
                    targetScroll = container.scrollWidth - container.clientWidth;
                }
            }
            container.scrollTo({
                left: targetScroll,
                behavior: 'smooth'
            });
        };

        // معالجة الأزرار
        nextBtn.addEventListener('click', () => scrollSlider('next'));
        prevBtn.addEventListener('click', () => scrollSlider('prev'));

        // التحريك التلقائي (Autoplay)
        let autoScrollInterval = setInterval(() => scrollSlider('next'), 3000); // تمرير كل 3 ثواني

        // إيقاف الحركة التلقائية عند التفاعل اليدوي
        container.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
        container.addEventListener('mouseleave', () => {
            // أعد التشغيل بعد 1.5 ثانية من ترك المؤشر
            autoScrollInterval = setInterval(() => scrollSlider('next'), 3000);
        });
    }

    // --------------------------------------
    // 3. وظيفة نافذة التحقق من الشهادة (Modal Logic)
    // --------------------------------------
    const modal = document.getElementById('verification-modal');
    // نستهدف رابط التنقل الذي يحمل href="#cheek"
    const checkLink = document.querySelector('a[href="#cheek"]');
    const closeBtn = document.querySelector('.close-btn');
    const verificationForm = document.getElementById('verification-form');
    const resultDiv = document.getElementById('verification-result');

    // دالة فتح النافذة
    if (checkLink && modal) {
        checkLink.addEventListener('click', function (e) {
            e.preventDefault(); // منع التنقل العادي (الذي يحاول الانتقال إلى قسم #cheek)
            modal.style.display = 'block';
            // مسح أي رسائل سابقة عند الفتح
            resultDiv.innerHTML = '';
            resultDiv.className = 'result-message';
        });

        // دالة إغلاق النافذة عند النقر على (x)
        closeBtn.addEventListener('click', function () {
            modal.style.display = 'none';
        });

        // دالة إغلاق النافذة عند النقر خارجها
        window.addEventListener('click', function (event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // معالجة إرسال النموذج (وظيفة التحقق - محاكاة)
    if (verificationForm) {
        verificationForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            const certNumber = document.getElementById('certificate-number').value.trim().toUpperCase();
            
            // --- هنا يجب ربط الكود بنظام التحقق الخاص بك (قاعدة بيانات أو API) ---
            // هذا مجرد مثال لمحاكاة النتيجة
            const validCertificates = ["MCH-2025-001", "MCH-2025-002", "MCH-2025-003"];
            
            resultDiv.innerHTML = '';
            resultDiv.className = 'result-message';

            if (validCertificates.includes(certNumber)) {
                resultDiv.classList.add('success');
                resultDiv.innerHTML = `✅ **الشهادة صحيحة.** <br> صادرة باسم: [اسم المتدرب]<br> الدورة: [اسم الدورة]`;
            } else if (certNumber === "") {
                resultDiv.classList.add('error');
                resultDiv.innerHTML = `⚠️ الرجاء إدخال الرقم التسلسلي للشهادة.`;
            } else {
                resultDiv.classList.add('error');
                resultDiv.innerHTML = `❌ **الشهادة غير صالحة.** <br> الرقم التسلسلي المدخل غير موجود في سجلاتنا.`;
            }
        });
    }

});