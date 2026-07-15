// ================================================================
// OFFLINE PREMIUM PORTFOLIO JAVASCRIPT (Local Storage Engine)
// ================================================================

// Global variables for managing state
const modalPanel = document.getElementById('modal-panel');
let base64ImgData = "";

// 1. Toggle Editor Modal Panel (Slide Up/Down)
function toggleEditor() {
    if (modalPanel.style.display === "flex") {
        modalPanel.style.display = "none";
    } else {
        modalPanel.style.display = "flex";
        loadFieldsToInputs();
    }
}

// 2. Process Local Image Upload & Convert to Base64 String
function processImage(event) {
    const file = event.target.files[0];
    if (file) {
        // Checking file size (limit under 500kb to prevent LocalStorage quota exceeding)
        if (file.size > 500 * 1024) {
            alert("Image size badi hai! Please 500kb se choti photo upload karein takki offline save ho sake.");
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            base64ImgData = e.target.result;
            const uiPic = document.getElementById('ui-pic');
            const fallback = document.getElementById('ui-fallback');
            
            uiPic.src = base64ImgData;
            uiPic.style.display = "block";
            fallback.style.display = "none";
        };
        reader.readAsDataURL(file);
    }
}

// 3. Save Form Inputs into Mobile LocalStorage
function saveData() {
    // Basic Details
    localStorage.setItem('f-name', document.getElementById('in-name').value);
    localStorage.setItem('f-email', document.getElementById('in-email').value);
    localStorage.setItem('f-phone', document.getElementById('in-phone').value);
    localStorage.setItem('f-resume', document.getElementById('in-resume').value);

    // Canva & Website Projects Links
    localStorage.setItem('f-p1', document.getElementById('in-p1').value);
    localStorage.setItem('f-p2', document.getElementById('in-p2').value);
    localStorage.setItem('f-p3', document.getElementById('in-p3').value);
    localStorage.setItem('f-p4', document.getElementById('in-p4').value);
    localStorage.setItem('f-pweb', document.getElementById('in-pweb').value);

    // Certificates verification Links
    localStorage.setItem('f-c1', document.getElementById('in-c1').value);
    localStorage.setItem('f-c2', document.getElementById('in-c2').value);

    // Save Image if processed
    if (base64ImgData) {
        try {
            localStorage.setItem('f-pic', base64ImgData);
        } catch (e) {
            alert("Mobile storage full hai ya image size badi hai. Choti photo upload karein.");
        }
    }

    // Update real-time UI & Close panel
    updateUI();
    toggleEditor();
    
    // Trigger Success Toast Notice
    showToast();
}

// 4. Load Values from LocalStorage back to Form Inputs
function loadFieldsToInputs() {
    document.getElementById('in-name').value = localStorage.getItem('f-name') || "Aapka Naam";
    document.getElementById('in-email').value = localStorage.getItem('f-email') || "aapkaemail@gmail.com";
    document.getElementById('in-phone').value = localStorage.getItem('f-phone') || "919999999999";
    document.getElementById('in-resume').value = localStorage.getItem('f-resume') || "#";

    document.getElementById('in-p1').value = localStorage.getItem('f-p1') || "#";
    document.getElementById('in-p2').value = localStorage.getItem('f-p2') || "#";
    document.getElementById('in-p3').value = localStorage.getItem('f-p3') || "#";
    document.getElementById('in-p4').value = localStorage.getItem('f-p4') || "#";
    document.getElementById('in-pweb').value = localStorage.getItem('f-pweb') || "#";

    document.getElementById('in-c1').value = localStorage.getItem('f-c1') || "#";
    document.getElementById('in-c2').value = localStorage.getItem('f-c2') || "#";
}

// 5. Update Portfolio UI Elements dynamically
function updateUI() {
    const name = localStorage.getItem('f-name') || "Aapka Naam";
    const email = localStorage.getItem('f-email') || "aapkaemail@gmail.com";
    const phone = localStorage.getItem('f-phone') || "919999999999";
    const resume = localStorage.getItem('f-resume') || "#";
    const pic = localStorage.getItem('f-pic');

    // Setting details
    document.getElementById('ui-name').textContent = name;
    document.getElementById('ui-email').textContent = "Mail: " + email;
    document.getElementById('ui-wa').href = "https://wa.me/" + phone + "?text=Hello!%20Maine%20aapka%20digital%20portfolio%20dekha.";
    document.getElementById('ui-resume').href = resume;

    // Setting Project Redirection Anchor links
    document.getElementById('ui-p1').href = localStorage.getItem('f-p1') || "#";
    document.getElementById('ui-p2').href = localStorage.getItem('f-p2') || "#";
    document.getElementById('ui-p3').href = localStorage.getItem('f-p3') || "#";
    document.getElementById('ui-p4').href = localStorage.getItem('f-p4') || "#";
    document.getElementById('ui-pweb').href = localStorage.getItem('f-pweb') || "#";

    // Setting Verification Anchor Links for Credentials
    document.getElementById('ui-c1').href = localStorage.getItem('f-c1') || "#";
    document.getElementById('ui-c2').href = localStorage.getItem('f-c2') || "#";

    // Show profile Image preview
    const uiPic = document.getElementById('ui-pic');
    const fallback = document.getElementById('ui-fallback');
    if (pic) {
        uiPic.src = pic;
        uiPic.style.display = "block";
        fallback.style.display = "none";
    } else {
        uiPic.style.display = "none";
        fallback.style.display = "block";
    }
}

// 6. Show Smooth Toast Notification Popups
function showToast() {
    const toast = document.getElementById('toast-box');
    toast.style.display = "block";
    setTimeout(() => { 
        toast.style.display = "none"; 
    }, 3000);
}

// Run UI rendering function on startup/window load
window.onload = updateUI;