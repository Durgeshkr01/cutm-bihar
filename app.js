// =============================================
// Student Form - App Logic
// =============================================

const studentForm = document.getElementById('studentForm');
const formSection = document.getElementById('formSection');
const thankYouSection = document.getElementById('thankYouSection');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const courseSelect = document.getElementById('course');
const classSelect = document.getElementById('classStatus');
const otherCourseField = document.getElementById('otherCourseField');
const otherCourseInput = document.getElementById('otherCourse');

// Show/hide "Other" course text input
courseSelect.addEventListener('change', () => {
    if (courseSelect.value === 'Other') {
        otherCourseField.classList.remove('hidden');
        otherCourseInput.required = true;
    } else {
        otherCourseField.classList.add('hidden');
        otherCourseInput.required = false;
        otherCourseInput.value = '';
    }
});

// Filter courses based on class selection
classSelect.addEventListener('change', () => {
    const val = classSelect.value;
    const options = courseSelect.querySelectorAll('option');
    courseSelect.value = '';
    otherCourseField.classList.add('hidden');
    otherCourseInput.required = false;
    otherCourseInput.value = '';

    options.forEach(opt => {
        if (!opt.value) { opt.style.display = ''; return; }
        if (val === '10th Passed') {
            opt.style.display = opt.classList.contains('course-10th') ? '' : 'none';
        } else if (val === '12th Passed') {
            opt.style.display = opt.classList.contains('course-12th') ? '' : 'none';
        } else {
            opt.style.display = '';
        }
    });
});

// Toast notification
function showToast(message, type = 'error') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Validate mobile number
function validateMobile(mobile) {
    return /^[6-9]\d{9}$/.test(mobile);
}

// Get message based on language
function msg(en, hi) {
    return currentLang === 'hi' ? hi : en;
}

// Form submit handler
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const district = document.getElementById('district').value;
    const classStatus = document.getElementById('classStatus').value;
    const courseVal = document.getElementById('course').value;
    const course = courseVal === 'Other' ? document.getElementById('otherCourse').value.trim() : courseVal;

    // Validation
    if (!name || !mobile || !district || !classStatus || !courseVal) {
        showToast(msg('Please fill all fields', 'कृपया सभी फील्ड भरें'));
        return;
    }

    if (courseVal === 'Other' && !course) {
        showToast(msg('Please enter your course name', 'कृपया अपने कोर्स का नाम लिखें'));
        return;
    }

    if (!validateMobile(mobile)) {
        showToast(msg('Please enter a valid 10-digit mobile number', 'कृपया सही मोबाइल नंबर डालें (10 अंक)'));
        return;
    }

    // Disable button & show loader
    submitBtn.disabled = true;
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');

    try {
        // Save to Firebase Firestore
        await db.collection('students').add({
            name: name,
            mobile: mobile,
            district: district,
            classStatus: classStatus,
            course: course,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            date: new Date().toLocaleDateString('en-IN'),
            createdAt: new Date().toISOString()
        });

        // Show thank you
        document.getElementById('thankName').textContent = name;
        formSection.classList.add('hidden');
        document.querySelector('.hero').classList.add('hidden');
        thankYouSection.classList.remove('hidden');

        // Reset form
        studentForm.reset();

    } catch (error) {
        console.error('Error:', error);
        showToast(msg('Something went wrong. Please try again.', 'कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।'));
    } finally {
        submitBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoader.classList.add('hidden');
    }
});

// Reset form for new registration
function resetForm() {
    thankYouSection.classList.add('hidden');
    formSection.classList.remove('hidden');
    document.querySelector('.hero').classList.remove('hidden');
    otherCourseField.classList.add('hidden');
    otherCourseInput.required = false;
    otherCourseInput.value = '';
    // Show all course options again
    courseSelect.querySelectorAll('option').forEach(opt => opt.style.display = '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
