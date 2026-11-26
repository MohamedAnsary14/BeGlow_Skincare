document.addEventListener('DOMContentLoaded', () => {
    // 1. Set current year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Auto-collapse mobile navbar when clicking a nav link
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar .btn');
    const navbarCollapse = document.getElementById('navbarNav');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });

    // 3. Auto-fill product in Order Form when clicking "اطلبي الآن"
    const orderButtons = document.querySelectorAll('.order-btn');
    const productSelect = document.getElementById('selectedProduct');
    const orderSection = document.getElementById('order-form');
    const orderCard = document.getElementById('orderCard');
    const nameInput = document.getElementById('customerName');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productValue = btn.getAttribute('data-product');
            
            if (productSelect && productValue) {
                productSelect.value = productValue;
                productSelect.classList.remove('is-invalid');
            }

            if (orderSection) {
                orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            if (orderCard) {
                orderCard.classList.remove('highlight-form');
                void orderCard.offsetWidth; // trigger reflow to restart animation
                orderCard.classList.add('highlight-form');
            }

            setTimeout(() => {
                if (nameInput) nameInput.focus({ preventScroll: true });
            }, 650);
        });
    });

    // 4. Form Validation & Order Submission
    const orderForm = document.getElementById('quickOrderForm');
    const successModalEl = document.getElementById('orderSuccessModal');
    const orderSummaryBox = document.getElementById('orderSummaryBox');

    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!orderForm.checkValidity()) {
                e.stopPropagation();
                orderForm.classList.add('was-validated');
                return;
            }

            const name = document.getElementById('customerName').value.trim();
            const phone = document.getElementById('customerPhone').value.trim();
            const product = document.getElementById('selectedProduct').value;
            const address = document.getElementById('customerAddress').value.trim();

            // Display order summary inside the modal
            if (orderSummaryBox) {
                orderSummaryBox.innerHTML = `
                    <div class="mb-1"><strong>الاسم:</strong> ${escapeHTML(name)}</div>
                    <div class="mb-1"><strong>رقم التواصل:</strong> ${escapeHTML(phone)}</div>
                    <div class="mb-1"><strong>الطلب:</strong> <span class="text-sage fw-bold">${escapeHTML(product)}</span></div>
                    <div><strong>العنوان / ملاحظة:</strong> ${escapeHTML(address)}</div>
                `;
            }

            // Show confirmation modal
            if (successModalEl) {
                const modal = new bootstrap.Modal(successModalEl);
                modal.show();
            }

            // Reset form
            orderForm.reset();
            orderForm.classList.remove('was-validated');
        });
    }

    // Helper function to sanitize text
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});