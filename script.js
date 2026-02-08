// 1. مصفوفة البيانات (Data)
const menuItems = [
    {
        name: "برجر",
        price: "800 بيسة",
        desc: "البرجر لدينا مصنوع من الكمال.",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop"
    },
    {
        name: "بيتزا",
        price: "1 ريال",
        desc: "تتميز شريحة البيتزا المثالية بتوازن صلصة الطماطم المنعشة.",
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop"
    },
    {
        name: "معكرونة",
        price: "600 بيسة",
        desc: "سلطات المعكرونة مع الخضار الطازجة وصلصة الخل المنعشة.",
        img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200&h=200&fit=crop"
    },
    {
        name: "النقانق",
        price: "1 ريال",
        desc: "إن شواء النقانق المقلية على اللهب المكشوف يعزز نكهتها المدخنة.",
        // رابط صورة النقانق
        img: "https://th.bing.com/th/id/R.222c577d7f648f966f50663dd665789e?rik=Y9Iec1dWKSKhLQ&pid=ImgRaw&r=0"
    },
    {
        name: "ساندويتش",
        price: "500 بيسة",
        desc: "شطيرة جبنة مشوية، مقرمشة ولذيذة.",
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200&h=200&fit=crop"
    },
    {
        name: "شرايح لحم",
        price: "900 بيسة",
        desc: "غالبا ما يكون عشاء شرائح اللحم الكلاسيكي.",
        img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=200&h=200&fit=crop"
    }
];

// 2. استدعاء العنصر الحاوي من HTML
const menuContainer = document.getElementById('menuContainer');

// 3. دالة الرسم (Render Function) مع الأنيميشن
function renderMenu() {
    menuContainer.innerHTML = ''; // تنظيف المحتوى القديم إن وجد
    
    // استخدام index لحساب التأخير الزمني لكل عنصر
    menuItems.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item';
        
        // حساب التأخير: كل عنصر يتأخر 0.15 ثانية عن الذي قبله
        // العنصر الأول: 0s, الثاني: 0.15s, الثالث: 0.30s ... وهكذا
        itemEl.style.animationDelay = `${index * 0.15}s`; 

        itemEl.innerHTML = `
            <div class="item-image-container">
                <img src="${item.img}" alt="${item.name}">
            </div>
            <div class="item-content">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <span class="item-price">${item.price}</span>
                </div>
                <p class="item-desc">${item.desc}</p>
            </div>
        `;
        
        menuContainer.appendChild(itemEl);
    });
}

// 4. تشغيل الدالة عند تحميل الصفحة
renderMenu();