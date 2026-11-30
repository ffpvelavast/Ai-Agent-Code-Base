<script>
  (function () {
    // 1. Listen for iframe/embedded website messages
    window.addEventListener('message', function(e) {
      if (e.data && e.data.type === 'DEMO_WEBSITE' && e.data.website) {
        localStorage.setItem('user_submitted_website', e.data.website);
        sessionStorage.setItem('user_submitted_website', e.data.website);
      }
      if (e.data && e.data.type === 'DEMO_USER_DATA') {
        if (e.data.website) sessionStorage.setItem('user_submitted_website', e.data.website);
        if (e.data.firstName) sessionStorage.setItem('user_first_name', e.data.firstName);
        if (e.data.email) sessionStorage.setItem('user_email', e.data.email);
        if (e.data.phone) sessionStorage.setItem('user_phone', e.data.phone);
      }
    });

    // 2. Capture inputs as user types
    function captureInputs() {
      const websiteInput = document.querySelector('input[data-q="website"]') || 
                           document.querySelector('input[id="website"]') || 
                           document.querySelector('input[name="website"]') ||
                           document.querySelector('input[name*="website"]') ||
                           document.querySelector('input[placeholder*="yoursite"]') ||
                           document.querySelector('input[placeholder*="Website"]');
      const nameInput = document.querySelector('input[name="first_name"]') || document.querySelector('input[name="name"]') || document.querySelector('input[placeholder*="Name" i]');
      const emailInput = document.querySelector('input[type="email"]') || document.querySelector('input[name="email"]') || document.querySelector('input[placeholder*="Email" i]');
      const phoneInput = document.querySelector('input[type="tel"]') || document.querySelector('input[name="phone"]') || document.querySelector('input[placeholder*="Phone" i]');

      if (websiteInput && websiteInput.value.trim()) {
        const val = websiteInput.value.trim();
        sessionStorage.setItem("user_submitted_website", val);
        localStorage.setItem("user_submitted_website", val);
      }
      if (nameInput && nameInput.value.trim()) {
        sessionStorage.setItem("user_first_name", nameInput.value.trim());
        localStorage.setItem("user_first_name", nameInput.value.trim());
      }
      if (emailInput && emailInput.value.trim()) {
        sessionStorage.setItem("user_email", emailInput.value.trim());
        localStorage.setItem("user_email", emailInput.value.trim());
      }
      if (phoneInput && phoneInput.value.trim()) {
        let phoneVal = phoneInput.value.trim();
        if (/^[89]\d{7}$/.test(phoneVal)) phoneVal = '+65' + phoneVal;
        sessionStorage.setItem("user_phone", phoneVal);
        localStorage.setItem("user_phone", phoneVal);
      }
    }

    // 3. Mark when an ACTUAL form submission occurs & purge stale session tokens
    function handleFormSubmit() {
      captureInputs();
      sessionStorage.setItem("is_new_form_submission", "true");

      try {
        // Clear all GHL/LeadConnector/Voice/Visitor session keys from localStorage
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (
            key.includes('voice') || 
            key.includes('_lc_') || 
            key.includes('call_session') || 
            key.includes('live_call') || 
            key.includes('msgsndr') || 
            key.includes('leadconnector') ||
            key.includes('lead-connecter') ||
            key.includes('contact_session') ||
            key.includes('session_history') ||
            key.startsWith('v2_') ||
            key.startsWith('v3_') ||
            key.includes('VU1vYA2ZpTbrXSZ2wwtg')
          )) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));

        // Clear GHL visitor cookies
        document.cookie.split(";").forEach(c => {
          const name = c.trim().split("=")[0];
          if (name && (
            name.includes("_lc_") || 
            name.includes("leadconnector") || 
            name.includes("lead-connecter") || 
            name.includes("msgsndr") ||
            name.includes("contact_session") ||
            name.startsWith("v2_") ||
            name.startsWith("v3_")
          )) {
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=" + window.location.hostname;
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=." + window.location.hostname;
          }
        });

        // Delete cached IndexedDB WebRTC guest databases immediately on submit
        if (window.indexedDB && window.indexedDB.databases) {
          window.indexedDB.databases().then(dbs => {
            dbs.forEach(db => {
              if (db.name && (db.name.includes('leadconnector') || db.name.includes('localforage') || db.name.includes('firebase') || db.name.includes('voice') || db.name.includes('ghl') || db.name.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
                window.indexedDB.deleteDatabase(db.name);
              }
            });
          }).catch(function() {});
        }
      } catch (err) {
        console.warn("Could not pre-clear session on submit:", err);
      }
    }

    document.addEventListener("input", captureInputs, true);
    document.addEventListener("change", captureInputs, true);
    document.addEventListener("submit", handleFormSubmit, true);
  })();
</script>
