// =============================================
// Admin Dashboard - Logic
// =============================================

let allStudents = [];

// DOM Elements
const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');
const pageLoader = document.getElementById('pageLoader');
const dashContent = document.getElementById('dashContent');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');

// ========== LOGIN ==========
// Check if already logged in
if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    showDashboard();
}

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        loginError.style.display = 'none';
        showDashboard();
    } else {
        loginError.style.display = 'block';
    }
});

function adminLogout() {
    sessionStorage.removeItem('adminLoggedIn');
    location.reload();
}

// ========== DASHBOARD ==========
function showDashboard() {
    loginSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    loadData();
}

async function loadData() {
    pageLoader.classList.remove('hidden');
    dashContent.classList.add('hidden');

    try {
        const snapshot = await db.collection('students')
            .orderBy('timestamp', 'desc')
            .get();

        allStudents = [];
        snapshot.forEach(doc => {
            allStudents.push({ id: doc.id, ...doc.data() });
        });

        renderDashboard();
    } catch (error) {
        console.error('Error loading data:', error);
        alert('Data could not be loaded. Please check Firebase config.');
    } finally {
        pageLoader.classList.add('hidden');
        dashContent.classList.remove('hidden');
    }
}

function renderDashboard() {
    // Total students
    document.getElementById('totalStudents').textContent = allStudents.length;
    document.getElementById('tableCount').textContent = allStudents.length;

    // Today's students
    const today = new Date().toLocaleDateString('en-IN');
    const todayCount = allStudents.filter(s => s.date === today).length;
    document.getElementById('todayStudents').textContent = todayCount;

    // District wise count
    const districtMap = {};
    allStudents.forEach(s => {
        districtMap[s.district] = (districtMap[s.district] || 0) + 1;
    });
    document.getElementById('totalDistricts').textContent = Object.keys(districtMap).length;

    // Course wise count
    const courseMap = {};
    allStudents.forEach(s => {
        courseMap[s.course] = (courseMap[s.course] || 0) + 1;
    });
    document.getElementById('totalCourses').textContent = Object.keys(courseMap).length;

    // Render district chart
    renderBarChart('districtChart', districtMap, 'district-bar');

    // Render course chart
    renderBarChart('courseChart', courseMap, 'course-bar');

    // Render table
    renderTable();

    // Re-apply language after rendering dynamic content
    applyLang();
}

function renderBarChart(containerId, dataMap, barClass) {
    const container = document.getElementById(containerId);
    const sorted = Object.entries(dataMap).sort((a, b) => b[1] - a[1]);
    const max = sorted.length > 0 ? sorted[0][1] : 1;

    if (sorted.length === 0) {
        container.innerHTML = '<p class="no-data">No data available</p>';
        return;
    }

    container.innerHTML = sorted.map(([label, count]) => {
        const pct = Math.max((count / max) * 100, 8);
        return `
            <div class="bar-item">
                <span class="bar-label">${escapeHtml(label)}</span>
                <div class="bar-track">
                    <div class="bar-fill ${barClass}" style="width: ${pct}%">${count}</div>
                </div>
            </div>
        `;
    }).join('');
}

function renderTable() {
    const tbody = document.getElementById('studentTableBody');

    if (allStudents.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="no-data">No students registered yet</td></tr>';
        return;
    }

    tbody.innerHTML = allStudents.map((s, i) => `
        <tr id="row-${s.id}">
            <td>${i + 1}</td>
            <td>${escapeHtml(s.name || '-')}</td>
            <td>${escapeHtml(s.mobile || '-')}</td>
            <td>${escapeHtml(s.district || '-')}</td>
            <td>${escapeHtml(s.classStatus || '-')}</td>
            <td>${escapeHtml(s.course || '-')}</td>
            <td>${escapeHtml(s.date || '-')}</td>
            <td><button class="btn-delete" onclick="deleteStudent('${s.id}', '${escapeHtml(s.name || '')}')" data-en="🗑️ Delete" data-hi="🗑️ हटाएं">🗑️ Delete</button></td>
        </tr>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Delete student
async function deleteStudent(id, name) {
    if (!confirm(`Are you sure you want to delete student: ${name}?`)) return;

    try {
        await db.collection('students').doc(id).delete();
        allStudents = allStudents.filter(s => s.id !== id);
        renderDashboard();
    } catch (error) {
        console.error('Error deleting student:', error);
        alert('Failed to delete student. Please try again.');
    }
}

// ========== EXCEL DOWNLOAD ==========
function downloadExcel() {
    if (allStudents.length === 0) {
        alert('No data available for download!');
        return;
    }

    const excelData = allStudents.map((s, i) => ({
        'S.No': i + 1,
        'Name': s.name || '',
        'Mobile Number': s.mobile || '',
        'District': s.district || '',
        'Class': s.classStatus || '',
        'Interested Course': s.course || '',
        'Registration Date': s.date || ''
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);

    // Column widths
    ws['!cols'] = [
        { wch: 6 },   // S.No
        { wch: 22 },  // Name
        { wch: 15 },  // Mobile
        { wch: 18 },  // District
        { wch: 20 },  // Class
        { wch: 18 },  // Course
        { wch: 15 }   // Date
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');

    const fileName = `CUTM_Bihar_Students_${new Date().toLocaleDateString('en-IN').replace(/\//g, '-')}.xlsx`;
    XLSX.writeFile(wb, fileName);
}
