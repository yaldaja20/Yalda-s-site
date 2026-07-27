// مطمئن شو که همه عناصر قبل از اجرای کد لود شده باشند
document.addEventListener("DOMContentLoaded", function() {

    // گرفتن دکمه و پاراگراف
    const aboutBtn = document.getElementById("aboutBtn");
    const message = document.getElementById("message");
    
    // فقط یک EventListener برای دکمه
    if (aboutBtn) {
        aboutBtn.addEventListener("click", function () {
            // تغییر متن پاراگراف
            message.textContent = "من یلدا هستم، یک وب دیزاینر مشتاق که عاشق خلق محتواست. هدفم فریلنسری تا اوایل نوامبره!"; 
        });
    }


    // مثال برای چک کردن فرم (اگر خواستی پیاده‌سازی کنی)
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            // جلوگیری از ارسال فرم به صورت پیش‌فرض
            event.preventDefault(); 
            
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const userMessage = document.getElementById("userMessage").value; // استفاده از ID صحیح textarea
            
            console.log("فرم ارسال شد!");
            console.log("نام:", name);
            console.log("ایمیل:", email);
            console.log("پیام:", userMessage);
            
            // اینجا می‌توانید کد ارسال واقعی به سرور را بنویسید.
            
            // موقتاً: پیغام موفقیت نمایش داده و فرم را خالی کن
            alert(`یلدا، پیام شما از طرف ${name} دریافت شد!`);
            contactForm.reset();
        });
    }

});
