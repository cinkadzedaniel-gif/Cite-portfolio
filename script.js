
// Отримуємо елементи меню
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Відкриття та закриття мобільного меню
menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Закриваємо меню після переходу за посиланням
navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// Автоматично встановлюємо поточний рік
document.getElementById("year").textContent =
    new Date().getFullYear();


// Анімація появи секцій під час прокручування
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


// Знаходимо всі секції з класом reveal
document.querySelectorAll(".reveal").forEach((section) => {

    observer.observe(section);

});



// TUTOR BOT PRICE CALCULATOR

const calculator = document.getElementById("tutorCalculator");

if (calculator) {

    // Демонстраційні ціни.
    // Після затвердження тарифів змінюй їх тут.
    const BASE_PRICE = 149;
    const SETUP_PRICE = 500;

    const options = calculator.querySelectorAll(".price-option");
    const setupCheckbox = document.getElementById("setupOption");

    const monthlyOutput = document.getElementById("monthlyPrice");
    const setupOutput = document.getElementById("setupPrice");
    const totalOutput = document.getElementById("totalPrice");

    const resetButton = document.getElementById("resetCalculator");

    // Перерахунок вартості
    function calculatePrice() {

        let monthlyPrice = BASE_PRICE;

        // Додаємо вартість вибраних функцій
        options.forEach((option) => {

            if (option.checked) {
                monthlyPrice += Number(option.dataset.price);
            }

        });

        // Разове налаштування
        const setupPrice = setupCheckbox.checked
            ? SETUP_PRICE
            : 0;

        // Загальна сума першого місяця
        const totalPrice = monthlyPrice + setupPrice;

        // Виводимо результати
        monthlyOutput.textContent = `${monthlyPrice} грн`;

        setupOutput.textContent = `${setupPrice} грн`;

        totalOutput.textContent = `${totalPrice} грн`;
    }

    // Слухаємо зміну кожного додаткового модуля
    options.forEach((option) => {

        option.addEventListener("change", calculatePrice);

    });

    // Слухаємо зміну налаштування
    setupCheckbox.addEventListener("change", calculatePrice);

    // Повернення початкового вибору
    resetButton.addEventListener("click", () => {

        options.forEach((option) => {
            option.checked = true;
        });

        setupCheckbox.checked = true;

        calculatePrice();

    });
 
    // Початковий розрахунок
    calculatePrice();
}


// BEAUTY BOT — перехід до замовлення тарифу
document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-order]");

    if (!button) return;

    const telegramWebApp = window.Telegram?.WebApp;

    // Якщо сайт відкритий у Telegram Mini App
    if (
        telegramWebApp &&
        typeof telegramWebApp.openTelegramLink === "function"
    ) {
        event.preventDefault();
        telegramWebApp.openTelegramLink(button.href);
    }

    // У браузері працює стандартне посилання href
});