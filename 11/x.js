// =====================
// DARK MODE
// =====================

const themeToggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "dark"){
document.body.classList.add("dark");
themeToggle.innerHTML = "☀️";
}

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

themeToggle.innerHTML = "☀️";

}else{

localStorage.setItem("theme","light");

themeToggle.innerHTML = "🌙";

}

});


// =====================
// LANGUAGE SYSTEM
// =====================

const languageSelect =
document.getElementById("language");

const translations = {

ar:{

title:"معرض رستم للسيارات",

nav1:"الرئيسية",
nav2:"السيارات",
nav3:"تاريخ المعرض",
nav4:"الوكلاء",
nav5:"التواصل",

heroTitle:"أكبر معرض سيارات في أربيل",

heroText:
"سيارات صغيرة وكبيرة وشاحنات وسيارات فاخرة بأفضل الأسعار وأحدث الموديلات.",

heroBtn:"استكشف السيارات",

stat1:"شركة سيارات",
stat2:"سيارة متوفرة",
stat3:"دولة وكيل",
stat4:"خدمة العملاء"

},

en:{

title:"Rustam Cars Showroom",

nav1:"Home",
nav2:"Cars",
nav3:"History",
nav4:"Agents",
nav5:"Contact",

heroTitle:"Largest Car Showroom In Erbil",

heroText:
"Luxury cars, trucks and family vehicles with the best prices.",

heroBtn:"Explore Cars",

stat1:"Car Brands",
stat2:"Available Cars",
stat3:"Countries",
stat4:"Customer Service"

},

ku:{

title:"پێشانگای ئۆتۆمبێلی روستم",

nav1:"سەرەکی",
nav2:"ئۆتۆمبێلەکان",
nav3:"مێژوو",
nav4:"نوێنەرەکان",
nav5:"پەیوەندی",

heroTitle:"گەورەترین پێشانگای ئۆتۆمبێل لە هەولێر",

heroText:
"ئۆتۆمبێلی بچووک و گەورە و بارهەڵگر بە باشترین نرخ.",

heroBtn:"بینینی ئۆتۆمبێلەکان",

stat1:"کۆمپانیا",
stat2:"ئۆتۆمبێل",
stat3:"وڵات",
stat4:"خزمەتگوزاری"

},

tr:{

title:"Rustam Otomobil Galerisi",

nav1:"Ana Sayfa",
nav2:"Araçlar",
nav3:"Tarihçe",
nav4:"Bayiler",
nav5:"İletişim",

heroTitle:"Erbil'in En Büyük Galerisi",

heroText:
"En yeni modeller ve en iyi fiyatlarla lüks araçlar.",

heroBtn:"Araçları Gör",

stat1:"Marka",
stat2:"Araç",
stat3:"Ülke",
stat4:"Müşteri Hizmeti"

}

};


// =====================
// CHANGE LANGUAGE
// =====================

function changeLanguage(lang){

document
.querySelectorAll("[data-lang]")
.forEach(element=>{

const key =
element.getAttribute("data-lang");

if(translations[lang][key]){

element.textContent =
translations[lang][key];

}

});

localStorage.setItem("language",lang);

}

languageSelect.addEventListener(
"change",
(e)=>{

changeLanguage(e.target.value);

}
);

const savedLanguage =
localStorage.getItem("language");

if(savedLanguage){

languageSelect.value =
savedLanguage;

changeLanguage(savedLanguage);

}
// =====================
// FORM SUBMIT (Contact)
// =====================

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
e.preventDefault();

const inputs = form.querySelectorAll("input, textarea");

const name = inputs[0].value;
const email = inputs[1].value;
const message = inputs[2].value;

// رسالة نجاح مؤقتة
alert("تم إرسال رسالتك بنجاح ✔");

// هنا ربط قاعدة البيانات (Backend API)
try {
await fetch("http://localhost:3000/contact", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
name,
email,
message
})
});

form.reset();

} catch (error) {
console.log("Error:", error);
alert("حدث خطأ في الإرسال ❌");
}
});


// =====================
// SCROLL ANIMATION
// =====================

const observer =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.style.opacity = 1;
entry.target.style.transform = "translateY(0)";
}

});

}, {
threshold: 0.2
});

document.querySelectorAll(
".car-card, .stat, .agent-box, .hours li"
).forEach(el => {

el.style.opacity = 0;
el.style.transform = "translateY(50px)";
el.style.transition = "0.6s ease";

observer.observe(el);

});


// =====================
// SIMPLE COUNTER ANIMATION
// =====================

function animateCounter(el, target){

let count = 0;

const speed = Math.ceil(target / 60);

const interval = setInterval(() => {

count += speed;

if(count >= target){
count = target;
clearInterval(interval);
}

el.textContent = count;

}, 30);

}

document.querySelectorAll(".stat h3").forEach(counter => {

const value = parseInt(counter.textContent);
animateCounter(counter, value);

});


// =====================
// AUTO LANGUAGE ON LOAD
// =====================

window.addEventListener("load", () => {

const lang =
localStorage.getItem("language");

if(lang){
changeLanguage(lang);
}

});
