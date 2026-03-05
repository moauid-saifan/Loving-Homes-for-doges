let currentIndex = 0;
const slides = document.querySelectorAll('.carousel-item');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none';
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

showSlide(currentIndex);
setInterval(nextSlide, 5000);

// --- تعديل الزووم لضمان التوافق ---
// إضافة فحص if لضمان عدم حدوث خطأ إذا كان العنصر غير موجود في الصفحة
if (document.getElementById('zoom-in')) {
    document.getElementById('zoom-in').addEventListener('click', function() {
        document.body.style.zoom = "1.5"; 
    });
}

if (document.getElementById('zoom-out')) {
    document.getElementById('zoom-out').addEventListener('click', function() {
        document.body.style.zoom = "1";
    });
}

let isDarkMode = false;  

if (document.getElementById('toggle-theme')) {
    document.getElementById('toggle-theme').addEventListener('click', function() {
        isDarkMode = !isDarkMode; 
        if (isDarkMode) {
            document.body.style.backgroundColor = "#333";
            document.body.style.color = "#fff";
        } else {
            document.body.style.backgroundColor = "#fff";
            document.body.style.color = "#000";
        }
    });
}
