/**
 * *****************************************************************
 * ПРАКТИЧНА РОБОТА № 7: СТВОРЕННЯ ФОРМИ ПІДПИСКИ
 * * Файл: script.js
 * Реалізація валідації email за допомогою RegExp та відображення <dialog>.
 * *****************************************************************
 */

// 1. Отримання елементів DOM
const form = document.getElementById('subscribe-form');
const emailInput = document.getElementById('email');
const errorMessage = document.getElementById('error-message');
const subscriptionCard = document.getElementById('subscription-card');
const successDialog = document.getElementById('success-dialog');
const subscribedEmailDisplay = document.getElementById('subscribed-email');
const successMessageH2 = document.getElementById('success-message'); // Новий елемент
const dismissButton = document.getElementById('dismiss-button');

// 2. Регулярний вираз для валідації email (згідно з умовою)
const EMAIL_REGEX = new RegExp('^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$');

function validateEmail(email) {
    return EMAIL_REGEX.test(email);
}

/**
 * Функція для відображення помилки (адаптовано під текст error.jpg).
 */
function displayError() {
    errorMessage.textContent = 'Please enter the valid email'; // Текст з дизайну
    emailInput.classList.add('invalid');
}

function clearError() {
    errorMessage.textContent = '';
    emailInput.classList.remove('invalid');
}


// 3. Обробник подачі форми
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    clearError();

    if (validateEmail(email)) {
        // УСПІШНА ВАЛІДАЦІЯ

        // 1. Оновлюємо текст в діалозі з фактичним email
        successMessageH2.innerHTML = `Your subscription has been placed for your <strong>${email}</strong>!`;

        // 2. Приховати основну форму
        subscriptionCard.style.display = 'none';

        // 3. Показати діалог успіху
        successDialog.showModal();

    } else {
        // ПОМИЛКА ВАЛІДАЦІЇ
        displayError();
    }
});


// 4. Обробник закриття діалогу
dismissButton.addEventListener('click', function () {
    // 1. Закрити діалог
    successDialog.close();

    // 2. Скинути стан форми та показати її знову
    subscriptionCard.style.display = 'block'; // Використовуємо 'block' замість 'flex' для скидання
    form.reset();
    clearError();
});