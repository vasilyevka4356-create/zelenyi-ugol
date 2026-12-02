// бургер-меню на мобилке
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', function () {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
});

// закрываем меню после клика по ссылке
document.querySelectorAll('.nav a').forEach(function (link) {
    link.addEventListener('click', function () {
        burger.classList.remove('open');
        nav.classList.remove('open');
    });
});


// фильтр каталога
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        cards.forEach(function (card) {
            const cats = card.dataset.cat.split(' ');

            if (filter === 'all' || cats.includes(filter)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});
