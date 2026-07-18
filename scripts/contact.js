document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('secure-contact-form');
    if (!form) return;

    const fields = [
        { id: 'contact-name', errorId: 'err-name', validator: val => val.trim().length > 0 },
        { id: 'contact-email', errorId: 'err-email', validator: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
        { id: 'contact-phone', errorId: 'err-phone', validator: val => /^\d+$/.test(val) && val.length >= 7 },
        { id: 'contact-msg', errorId: 'err-msg', validator: val => val.trim().length > 0 }
    ];

    fields.forEach(f => {
        const inputEl = document.getElementById(f.id);
        if (!inputEl) return;

        inputEl.addEventListener('input', () => {
            validateField(inputEl, f);
        });
    });

    function validateField(inputEl, fieldConfig) {
        const container = inputEl.parentElement;
        const errorEl = document.getElementById(fieldConfig.errorId);
        const isValid = fieldConfig.validator(inputEl.value);

        if (isValid) {
            container.classList.remove('invalid-state');
            container.classList.add('valid-state');
            if (errorEl) errorEl.style.display = 'none';
        } else {
            container.classList.remove('valid-state');
            container.classList.add('invalid-state');
            if (errorEl) errorEl.style.display = 'block';
        }
        return isValid;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let allValid = true;

        fields.forEach(f => {
            const inputEl = document.getElementById(f.id);
            if (inputEl) {
                const isValid = validateField(inputEl, f);
                if (!isValid) allValid = false;
            }
        });

        if (allValid) {
            const btn = form.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            
            btn.style.background = 'linear-gradient(90deg, #39FF14, #00D4FF)';
            btn.innerHTML = `<i class="fas fa-check-circle"></i> Connection Handshake Confirmed`;
            btn.disabled = true;

            setTimeout(() => {
                form.reset();
                fields.forEach(f => {
                    const el = document.getElementById(f.id);
                    if(el) el.parentElement.classList.remove('valid-state', 'invalid-state');
                });
                btn.style.background = '';
                btn.innerHTML = originalHTML;
                btn.disabled = false;
                alert("Transmission encrypted and dispatched successfully.");
            }, 2000);
        }
    });
});