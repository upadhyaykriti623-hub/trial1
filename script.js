// Language codes for major Indian languages
const LANGUAGE_CODES = {
  'en': 'en',
  'hi': 'hi',
  'bn': 'bn',
  'te': 'te',
  'mr': 'mr',
  'ta': 'ta',
  'ur': 'ur',
  'gu': 'gu',
  'kn': 'kn',
  'or': 'or',
  'ml': 'ml',
  'pa': 'pa',
  'as': 'as'
};

// Language names mapping
const LANGUAGE_NAMES = {
  'en': 'English',
  'hi': 'हिंदी',
  'bn': 'বাংলা',
  'te': 'తెలుగు',
  'mr': 'मराठी',
  'ta': 'தமிழ்',
  'ur': 'اردو',
  'gu': 'ગુજરાતી',
  'kn': 'ಕನ್ನಡ',
  'or': 'ଓଡ଼ିଆ',
  'ml': 'മലയാളം',
  'pa': 'ਪੰਜਾਬੀ',
  'as': 'অসমীয়া'
};

// Language toggle - Enhanced for multiple Indian languages
function setLanguage(lang) {
  // Save language preference
  localStorage.setItem('preferredLanguage', lang);
  
  // Update all translatable elements
  document.querySelectorAll("[data-en]").forEach(el => {
    const translation = el.getAttribute(`data-${lang}`);
    if (translation) {
      // Check if element should preserve HTML (for elements with HTML tags)
      if (translation.includes('<')) {
        el.innerHTML = translation;
      } else {
        el.textContent = translation;
      }
    }
  });
  
  // Update placeholders
  document.querySelectorAll("[data-placeholder-en]").forEach(el => {
    const placeholder = el.getAttribute(`data-placeholder-${lang}`);
    if (placeholder) {
      el.placeholder = placeholder;
    }
  });
  
  // Update select options
  document.querySelectorAll("select option[data-en]").forEach(option => {
    const translation = option.getAttribute(`data-${lang}`);
    if (translation && option.textContent !== translation) {
      option.textContent = translation;
    }
  });
  
  // Update language selector dropdown
  const langSelector = document.getElementById('langSelector');
  if (langSelector) {
    langSelector.value = lang;
  }
  
  // Update active language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.dataset.lang === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // Update HTML lang attribute
  if (LANGUAGE_CODES[lang]) {
    document.documentElement.lang = lang;
  }
}

// Load saved language preference on page load
function loadLanguage() {
  const savedLang = localStorage.getItem('preferredLanguage') || 'en';
  setLanguage(savedLang);
}

// Initialize translation on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadLanguage);
} else {
  loadLanguage();
}

// Voice recognition input
function startRecognition(fieldId) {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'hi-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.start();

  recognition.onresult = (event) => {
    document.getElementById(fieldId).value = event.results[0][0].transcript;
  };
  recognition.onerror = (event) => {
    alert('Error: ' + event.error);
  };
}

// Save labour registration details in localStorage
document.addEventListener("DOMContentLoaded", () => {
  const labourForm = document.getElementById("labourForm");
  if (labourForm) {
    labourForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const labourData = {
        name: document.getElementById("name").value,
        trade: document.getElementById("trade").value,
        contact: document.getElementById("contact").value,
        area: document.getElementById("area").value,
        wage: document.getElementById("wage").value
      };
      localStorage.setItem("labourData", JSON.stringify(labourData));
      alert("Registration Successful! / पंजीकरण सफल!");
      window.location.href = "labour_dashboard.html";
    });
  }

  // Load data on dashboard
  const profileSection = document.getElementById("labourProfile");
  if (profileSection) {
    const storedData = localStorage.getItem("labourData");
    if (storedData) {
      const data = JSON.parse(storedData);
      document.getElementById("labourName").textContent = data.name;
      document.getElementById("labourTrade").textContent = data.trade;
      document.getElementById("labourArea").textContent = data.area;
      document.getElementById("labourWage").textContent = "₹ " + data.wage;
    }
  }
});
