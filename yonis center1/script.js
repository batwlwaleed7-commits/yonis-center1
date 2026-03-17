// بيانات المنتجات الكاملة
const products = {
    phones: [
        { name: 'iPhone 17 Pro Max', price: '175,000', image: 'img/1777.avif' },
        { name: 'iPhone 17 Pro', price: '110,000', image: 'img/17.jfif' },
        { name: 'iPhone 16 Pro Max', price: '110,000', image: 'img/16.webp' },
        { name: 'iPhone 15 Pro Max', price: '90,000', image: 'img/15.jpg' },
        { name: 'iPhone 14 Pro Max', price: '80,000', image: 'img/i14i.jpg' },
        { name: 'iPhone 13 Pro Max', price: '75,000-70.000', image: 'img/i11po.webp' },
        { name: 'iPhone 13 Pro', price: '45,000', image: 'img/ايفون.jfif' },
        { name: 'iPhone 12 Pro Max', price: '50,000', image: 'img/i12.webp' },
        { name: 'iPhone 11 Pro Max', price: '40,000', image: 'img/11i11.jpg' },
        { name: 'iPhone 11 Pro', price: '29,000', image: 'img/11i.jpg' },
        { name: 'Smart10', price: '12,000', image: 'img/inf.webp' },
        { name: 'Realme-60X', price: '20,000', image: 'img/ree.webp' },
        { name: 'Realme-C71', price: '15,000', image: 'img/1.jpg' },
        { name: 'Galaxy-A07 -64', price: '15,000', image: 'img/saa.webp' },
        { name: 'Galaxy-A07 -128', price: '17,000', image: 'img/saa.webp' }
    ],
    laptops: [
        { name: 'HP Pavilion', price: '30,000', image: 'img/l1.webp' },
        { name: 'Dell XPS', price: '25,000', image: 'img/d1.webp' }
    ],
    ipads: [
        { name: 'iPad 11', price: '55,000', image: 'img/i11.webp' },
        { name: 'iPad infinix', price: '25,000', image: 'img/in.webp' },
        { name: 'iPad HONOR 10', price: '45,000', image: 'img/ho.webp' },
        { name: 'iPad Tab 20 WiFi', price: '15,000', image: 'img/wii.webp' },
        { name: 'ايباد اطفال', price: '8,000', image: 'img/g.webp' }
    ],
    accessories: [
        { name: 'مثبت هاتف', price: '80,000', image: 'img/k24.jpg' },
        { name: 'راوتر لاسلكي', price: '60,000', image: 'img/c80.jpg' },
        { name: 'شاحن راوتر usp', price: '25,000', image: 'img/430p.webp' },
        { name: 'مراة', price: '8,000', image: 'img/led.webp' },
        { name: 'دي جي', price: '25,000', image: 'img/kts.jfif' },
        { name: 'دي جي صغير', price: '5,000', image: 'img/gts.jpg' },
        { name: 'حامل مبايل لاسلكي ', price: '20,000', image: 'img/k007.jpg' },
        { name: 'مصباح شاحن', price: '10,000', image: 'img/type.jpg' },
        { name: 'بور بوينت', price: '45,000', image: 'img/pb764.jfif' },
         { name: 'شاحن ايفون', price: '25,000 - 35,000', image: 'img/sh1.webp' },
        { name: 'شاحن سامسونج', price: '35,000', image: 'img/sh2.jpg' },
        { name: 'شاحن ', price: '20,000', image: 'img/sh3.jpg' },
        { name: 'مايك لاسلكي', price: '35,000', image: 'img/ماكرو.jfif' }
    ],
    gifts: [
        { name: 'كرامفون - اسطوانات', price: '100,000', image: 'img/كرا.jfif' },
        { name: 'الاكواب', price: '5,000 - 10,000', image: 'img/كوب.jfif' },
        { name: 'مطحنة قهوة يدوية', price: '25,000 - 40,000', image: 'img/كوفي.jfif' },
        { name: 'غلاية القهوة العربية', price: '50,000', image: 'img/كاا.jfif' },
        { name: 'مباخر', price: '15,000', image: 'img/مباخر.jfif' },
        { name: 'موسقئ', price: '15,000', image: 'img/موسيقز.jfif' },
        { name: 'راديو قديم', price: '15,000', image: 'img/راديو.jfif' },
        { name: 'مبخرة', price: '35,000', image: 'img/مبخره.jfif' },
        { name: 'هاتف ارضي قديم', price: '15,000', image: 'img/هاتف.jfif' },
        { name: 'أباجورة فطر', price: '15,000', image: 'img/مصباح.jfif' },
        { name: 'مبخرة', price: '20,000', image: 'img/مبخر.jfif' },
        { name: 'ساعات', price: '10,000', image: 'img/ساعه.jfif' },
        { name: 'سيت شموع', price: '20,000', image: 'img/ss3.jfif' },
        { name: 'شموع مع استاند', price: '8,000 ', image: 'img/ss2.jfif' },
        { name: 'شموع ', price: '5,000', image: 'img/شموع.jfif' },
        { name: 'لوحة رسم مع الالوان مع فرش', price: '15,000', image: 'img/ss4.jfif' },
        { name: 'كتب', price: '5,000', image: 'img/كتب.jfif' }
    ],
    spa:[{ name: 'مكينة حلاقة', price: '15,000', image: 'img/hair.avif' },
        { name: 'مكينة حلاقة', price: '30,000', image: 'img/hair2.jfif' },
        { name: 'مكينة عناية نسائية', price: '25,000', image: 'img/tri.webp' },
        { name: 'وسادة رقبه', price: '15,000', image: 'img/hx.jpg' },
        { name: 'شسوار شعر', price: '25,000', image: 'img/hp13.jfif' },
        { name: 'كاوية شعر', price: '25,000', image: 'img/hp42.webp' },
        { name: 'شسوار شعر', price: '35,000', image: 'img/hp11.webp' },
        { name: 'جهاز ازالة وبر', price: '10,000', image: 'img/hp70.jpg' },
        { name: 'جهاز تنظف الاسنان', price: '35,000', image: 'img/wat.jpg' },
        { name: 'فرشة اسنان', price: '35,000', image: 'img/hp60.jfif' },
        { name: 'عطور', price: '10,000 - 25,000', image: 'img/عطور.jfif' },
        { name: 'ميزان', price: '25,000', image: 'img/hi21.jpg' }
    ],
    headphones:[{ name: 'سماعات ANC', price: '40,000', image: 'img/s1.jfif' },
        { name: 'سماعات realme', price: '70,000', image: 'img/s2.jpg' },
        { name: 'سماعات ايفون', price: '200,000', image: 'img/s3.jpg' },
        { name: 'سماعات hoco', price: '30,000', image: 'img/s4.jpg' },
        { name: 'سماعات  cat', price: '25,000', image: 'img/s5.jpg' },
        { name: 'سماعات لاسلكية', price: '15,000', image: 'img/s6.jfif' },
        { name: 'سماعات QC-P9', price: '10,000', image: 'img/s7.jpg' }
    ],

};

// عناصر الصفحة
const homeScreen = document.getElementById('home');
const mainContent = document.getElementById('mainContent');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const categoriesView = document.getElementById('categoriesView');
const productsView = document.getElementById('productsView');

// الدخول للموقع (من الصفحة الرئيسية)
function enterSite() {
    homeScreen.style.display = 'none';
    mainContent.classList.add('show');
    backToHomeBtn.classList.add('show'); // إظهار زر العودة
    window.scrollTo(0, 0);
}

// العودة للصفحة الرئيسية
function goToHome() {
    homeScreen.style.display = 'block';
    mainContent.classList.remove('show');
    backToHomeBtn.classList.remove('show'); // إخفاء زر العودة
    categoriesView.style.display = 'block';
    productsView.style.display = 'none';
    window.scrollTo(0, 0);
}

// عرض منتجات قسم معين
function showCategory(category) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    products[category].forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-price">${p.price} د.ع</div>
                <button class="product-whatsapp" onclick="window.open('https://wa.me/964780332867?text=${encodeURIComponent('أريد طلب: ' + p.name)}', '_blank')">
                    <i class="fab fa-whatsapp"></i> طلب عبر واتساب
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    let title = '';
    if (category === 'phones') title = 'هواتف';
    else if (category === 'laptops') title = 'لابتوبات';
    else if (category === 'ipads') title = 'الايبادات';
    else if (category === 'accessories') title = 'الملحقات';
    else if (category === 'gifts') title = 'الانتيكات';
    else if (category === 'spa') title ='العناية';
    else if (category === 'headphones') title ='السماعات';   // القسم الجديد

    document.getElementById('categoryTitle').textContent = title;

    categoriesView.style.display = 'none';
    productsView.style.display = 'block';
}// العودة للأقسام من المنتجات
function backToCategories() {
    categoriesView.style.display = 'block';
    productsView.style.display = 'none';
}