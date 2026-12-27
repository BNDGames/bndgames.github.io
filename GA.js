function loadGA() {
    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-5YGZ8K86JH';
    document.head.appendChild(gaScript);

    gaScript.onload = function() {
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', 'G-5YGZ8K86JH');
    };
}

function setGameEnabled(enabled) {
    const cards = document.querySelectorAll('.tiles-container');
    cards.forEach(card => {
        card.style.opacity = enabled ? '1' : '0.5';
        card.style.pointerEvents = enabled ? 'auto' : 'none';
        if (!enabled) {
            card.setAttribute('aria-disabled', 'true');
            card.tabIndex = -1;
        } else {
            card.removeAttribute('aria-disabled');
            card.removeAttribute('tabindex');
        }
    });
}

function updateGameLinks(hasConsent) {
    document.querySelectorAll('.tiles-container').forEach(link => {
        const url = new URL(link.href);
        if (hasConsent) {
            url.searchParams.set('consent', '1');
        } else {
            url.searchParams.delete('consent');
        }
        link.href = url.toString();
    });
}

function showConsentPopup() {
    const consent = localStorage.getItem('ga_consent');
    if (consent === null) {
        document.getElementById('consent-popup').style.display = 'block';
        setGameEnabled(false);
        updateGameLinks(false);
    } else if (consent === 'true') {
        setGameEnabled(true);
        updateGameLinks(true);
        loadGA();
    } else {
        setGameEnabled(true);
        updateGameLinks(false);
    }
}

function acceptConsent() {
    localStorage.setItem('ga_consent', 'true');
    document.getElementById('consent-popup').style.display = 'none';
    setGameEnabled(true);
    updateGameLinks(true);
    loadGA();
}

function rejectConsent() {
    localStorage.setItem('ga_consent', 'false');
    document.getElementById('consent-popup').style.display = 'none';
    setGameEnabled(true);
    updateGameLinks(false);
}

function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,ms,zh-CN,ta',
        autoDisplay: false
    }, 'google_translate_element');
}

function triggerGoogleTranslate(langCode) {
    // Set the google translate cookie to the selected language
    const domain = window.location.hostname;
    const cookieValue = `/en/${langCode}`;
    
    document.cookie = `googtrans=${cookieValue}; path=/;`;
    document.cookie = `googtrans=${cookieValue}; domain=.${domain}; path=/;`;
    
    // Reload to apply the translation
    window.location.reload();
}

// Keep the dropdown showing the currently selected language after reload
document.addEventListener('DOMContentLoaded', () => {
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-zA-Z\-]+)/);
    if (match && match[1]) {
        const select = document.getElementById('language-select');
        if (select) select.value = match[1];
    }
});

document.addEventListener('DOMContentLoaded', function() {
    showConsentPopup();
    document.getElementById('consent-accept').onclick = acceptConsent;
    document.getElementById('consent-reject').onclick = rejectConsent;
});