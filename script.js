const menuBtn = document.getElementById('menuBtn');
const closeMenu = document.getElementById('closeMenu');
const sidePanel = document.getElementById('sidePanel');

const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartPanel = document.getElementById('cartPanel');

const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');

// Left Panel
menuBtn.addEventListener('click', () => {
    sidePanel.classList.remove('hidden');
    sidePanel.classList.add('slide-in-left');
});
closeMenu.addEventListener('click', () => {
    sidePanel.classList.add('hidden');
    sidePanel.classList.remove('slide-in-left');
});

// Right Panel
cartBtn.addEventListener('click', () => {
    cartPanel.classList.remove('hidden');
    cartPanel.classList.add('slide-in-right');
});
closeCart.addEventListener('click', () => {
    cartPanel.classList.add('hidden');
    cartPanel.classList.remove('slide-in-right');
});

// Search toggle (desktop)
searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('hidden');
});



const toggles = document.querySelectorAll(".faq-toggle");

toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
        const content = toggle.nextElementSibling;
        const icon = toggle.querySelector("span:last-child");

        // Close any other open FAQ
        toggles.forEach((t) => {
            const otherContent = t.nextElementSibling;
            const otherIcon = t.querySelector("span:last-child");
            if (t !== toggle) {
                otherContent.style.maxHeight = null;
                otherIcon.textContent = "+";
            }
        });

        // Toggle this FAQ
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            icon.textContent = "+";
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            icon.textContent = "−";
        }
    });
});

// Script: Make each card independent (variants + thumbnail switching)
(function () {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach((card) => {
        const variantBtns = Array.from(card.querySelectorAll('.variant-btn'));
        const priceEl = card.querySelector('.current-price');
        const oldEl = card.querySelector('.old-price');
        const discEl = card.querySelector('.discount');
        const titleEl = card.querySelector('.product-title');
        const baseTitle = card.querySelector('[data-base-title]')?.dataset.baseTitle || '';
        const thumbs = Array.from(card.querySelectorAll('.thumb'));
        const mainImg = card.querySelector('.main-img');

        // Helper to safely set main image with a fade
        function setMainImg(src) {
            // fade out
            mainImg.style.opacity = 0;
            // after fade-out set src and fade in
            setTimeout(() => {
                mainImg.src = src || '';
                mainImg.style.opacity = 1;
            }, 150);
        }

        // Initialize variants: make first active
        if (variantBtns.length) {
            variantBtns.forEach((btn, idx) => {
                btn.addEventListener('click', () => {
                    // reset styles for all
                    variantBtns.forEach(b => {
                        b.classList.remove('bg-green-100', 'text-green-700', 'border-green-400');
                        b.classList.add('text-gray-700', 'border-gray-300');
                    });

                    // activate clicked
                    btn.classList.add('bg-green-100', 'text-green-700', 'border-green-400');
                    btn.classList.remove('text-gray-700', 'border-gray-300');

                    // update price / old / discount / title
                    const price = btn.dataset.price ?? '';
                    const old = btn.dataset.old ?? '';
                    const disc = btn.dataset.discount ?? '';
                    const vtitle = btn.dataset.title ?? '';

                    if (priceEl) priceEl.textContent = `Rs. ${price}`;
                    if (oldEl) oldEl.textContent = old;
                    if (discEl) discEl.textContent = disc;
                    if (titleEl) titleEl.textContent = `${baseTitle} – ${vtitle}`;
                });

                // auto-select first
                if (idx === 0) btn.click();
            });
        }

        // Thumbnail switching (select first thumb as default)
        if (thumbs.length) {
            thumbs.forEach((t, idx) => {
                t.addEventListener('click', () => {
                    // remove ring/border from others
                    thumbs.forEach(x => {
                        x.classList.remove('ring-2', 'ring-blue-500', 'border-blue-500');
                    });
                    t.classList.add('ring-2', 'ring-blue-500');
                    // prefer data-full, then src (both may be empty - user will fill)
                    const full = t.dataset.full;
                    if (full) {
                        setMainImg(full);
                    } else if (t.src) {
                        setMainImg(t.src);
                    } else {
                        // keep empty but still trigger fade to show bg
                        setMainImg('');
                    }
                });

                // auto-select first thumbnail
                if (idx === 0) t.click();
            });
        }
    });
})();




const sortBtn = document.getElementById('sortBtn');
const filterBtn = document.getElementById('filterBtn');
const sortPanel = document.getElementById('sortPanel');
const filterPanel = document.getElementById('filterPanel');

sortBtn.addEventListener('click', () => {
    sortPanel.classList.toggle('hidden');
    filterPanel.classList.add('hidden'); // close filter if open
});

filterBtn.addEventListener('click', () => {
    filterPanel.classList.toggle('hidden');
    sortPanel.classList.add('hidden'); // close sort if open
});


