// =============================================
// Language Toggle - Hindi / English
// =============================================

let currentLang = localStorage.getItem('appLang') || 'en';

function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('appLang', lang);
    applyLang();
}

function applyLang() {
    // Update toggle buttons
    document.getElementById('langEn').classList.toggle('active', currentLang === 'en');
    document.getElementById('langHi').classList.toggle('active', currentLang === 'hi');

    // Update all elements with data-en / data-hi attributes
    document.querySelectorAll('[data-en]').forEach(el => {
        const text = el.getAttribute('data-' + currentLang);
        if (text) {
            el.textContent = text;
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-en-ph]').forEach(el => {
        const ph = el.getAttribute('data-' + currentLang + '-ph');
        if (ph) {
            el.placeholder = ph;
        }
    });

    // Update select options with data attributes
    document.querySelectorAll('select option[data-en]').forEach(opt => {
        const text = opt.getAttribute('data-' + currentLang);
        if (text) {
            opt.textContent = text;
        }
    });
}

// Apply language on page load
document.addEventListener('DOMContentLoaded', () => {
    applyLang();
});
