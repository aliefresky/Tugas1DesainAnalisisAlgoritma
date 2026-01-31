// Data mata kuliah
let courses = [];

// Konstanta untuk waktu kuliah
const timeSlots = [
    "07:00 - 08:40",
    "08:50 - 10:30",
    "10:40 - 12:20",
    "13:00 - 14:40",
    "14:50 - 16:30",
    "16:40 - 18:20",
    "18:30 - 20:10"
];

// Hanya 3 hari yang tersedia
const days = ["Senin", "Selasa", "Rabu"];

// Warna untuk setiap mata kuliah
const courseColors = [
    "#4a6491", "#e74c3c", "#2ecc71", "#f39c12", 
    "#9b59b6", "#1abc9c", "#d35400", "#3498db",
    "#e67e22", "#16a085", "#8e44ad", "#c0392b",
    "#27ae60", "#8e44ad", "#2c3e50", "#7f8c8d"
];

// DOM Elements
const courseNameInput = document.getElementById('courseName');
const courseCodeInput = document.getElementById('courseCode');
const daySelect = document.getElementById('daySelect');
const timeSelect = document.getElementById('timeSelect');
const roomSelect = document.getElementById('roomSelect');
const addCourseBtn = document.getElementById('addCourseBtn');
const resetBtn = document.getElementById('resetBtn');
const generateScheduleBtn = document.getElementById('generateScheduleBtn');
const courseList = document.getElementById('courseList');
const statusMessage = document.getElementById('statusMessage');
const scheduleTableBody = document.getElementById('scheduleTableBody');
const scheduleContainer = document.getElementById('scheduleContainer');
const scrollLeftBtn = document.getElementById('scrollLeftBtn');
const scrollRightBtn = document.getElementById('scrollRightBtn');
const scrollTodayBtn = document.getElementById('scrollTodayBtn');
const dayIndicator = document.getElementById('dayIndicator');
const scheduleTable = document.getElementById('scheduleTable');

// Event Listeners
addCourseBtn.addEventListener('click', addCourse);
resetBtn.addEventListener('click', resetAll);
generateScheduleBtn.addEventListener('click', generateSchedule);
scrollLeftBtn.addEventListener('click', scrollLeft);
scrollRightBtn.addEventListener('click', scrollRight);
scrollTodayBtn.addEventListener('click', scrollToToday);

// Fungsi untuk menambahkan mata kuliah
function addCourse() {
    const name = courseNameInput.value.trim();
    const code = courseCodeInput.value.trim();
    const day = daySelect.value;
    const time = parseInt(timeSelect.value);
    const room = roomSelect.value.trim();
    
    if (!name || !code || !room) {
        showStatus('Harap isi semua field!', 'error');
        return;
    }
    
    // Cek apakah sudah ada mata kuliah dengan kode yang sama
    if (courses.some(course => course.code === code)) {
        showStatus(`Mata kuliah dengan kode ${code} sudah ada!`, 'error');
        return;
    }
    
    // Cek apakah hari valid (hanya Senin, Selasa, Rabu)
    if (!days.includes(day)) {
        showStatus(`Hari "${day}" tidak valid! Hanya Senin, Selasa, dan Rabu yang diperbolehkan.`, 'error');
        return;
    }
    
    // Cek apakah waktu valid
    if (time < 1 || time > timeSlots.length) {
        showStatus(`Waktu tidak valid! Pilih antara 1-${timeSlots.length}`, 'error');
        return;
    }
    
    // Cek apakah ada bentrok jadwal
    const hasConflict = courses.some(course => 
        course.day === day && 
        course.time === time && 
        course.room === room
    );
    
    if (hasConflict) {
        showStatus(`Bentrok jadwal! Sudah ada mata kuliah di ${day}, ${timeSlots[time-1]}, ${room}`, 'error');
        return;
    }
    
    // Tambahkan mata kuliah ke dalam array
    const newCourse = {
        name: name,
        code: code,
        day: day,
        time: time,
        room: room,
        color: courseColors[courses.length % courseColors.length]
    };
    
    courses.push(newCourse);
    
    // Tampilkan dalam daftar
    displayCourseList();
    
    // Reset form input
    courseNameInput.value = '';
    courseCodeInput.value = '';
    roomSelect.value = '';
    
    showStatus(`Mata kuliah "${name}" berhasil ditambahkan!`, 'success');
}

// Fungsi untuk menampilkan daftar mata kuliah
function displayCourseList() {
    courseList.innerHTML = '';
    
    if (courses.length === 0) {
        courseList.innerHTML = '<div style="text-align: center; padding: 20px; color: #777;">Belum ada mata kuliah yang ditambahkan</div>';
        return;
    }
    
    courses.forEach((course, index) => {
        const courseItem = document.createElement('div');
        courseItem.className = 'course-item';
        courseItem.innerHTML = `
            <span>${course.code}</span>
            ${course.name} (${course.day}, ${timeSlots[course.time-1]}, ${course.room})
            <button onclick="removeCourse(${index})">Hapus</button>
        `;
        courseList.appendChild(courseItem);
    });
}

// Fungsi untuk menghapus mata kuliah
function removeCourse(index) {
    if (index >= 0 && index < courses.length) {
        const courseName = courses[index].name;
        courses.splice(index, 1);
        displayCourseList();
        showStatus(`Mata kuliah "${courseName}" berhasil dihapus!`, 'success');
    }
}

// Fungsi untuk mereset semua data
function resetAll() {
    courses = [];
    displayCourseList();
    clearScheduleTable();
    showStatus('Semua data telah direset!', 'info');
}

// Fungsi untuk membersihkan tabel jadwal
function clearScheduleTable() {
    scheduleTableBody.innerHTML = '';
    
    // Isi tabel dengan baris waktu
    for (let i = 0; i < timeSlots.length; i++) {
        const row = document.createElement('tr');
        
        // Kolom waktu
        const timeCell = document.createElement('td');
        timeCell.className = 'time-cell';
        timeCell.textContent = timeSlots[i];
        row.appendChild(timeCell);
        
        // Kolom untuk setiap hari (hanya 3 hari)
        for (let j = 0; j < days.length; j++) {
            const cell = document.createElement('td');
            cell.id = `cell-${j}-${i}`;
            row.appendChild(cell);
        }
        
        scheduleTableBody.appendChild(row);
    }
    
    // Update indikator hari
    updateDayIndicator();
    
    // Periksa apakah scroll diperlukan
    checkScrollNeeded();
}

// Fungsi untuk update indikator hari
function updateDayIndicator() {
    const daySpans = dayIndicator.querySelectorAll('span');
    const today = new Date().getDay(); // 0 = Minggu, 1 = Senin, ...
    
    daySpans.forEach((span, index) => {
        // Hari Senin = 1 dalam JavaScript Date, tapi kita punya index 0 untuk Senin
        if (today === 0 || today > 3) {
            // Minggu, Kamis, Jumat, Sabtu - tidak ada dalam jadwal 3 hari
            span.classList.remove('current-day');
        } else if (index === today - 1) {
            span.classList.add('current-day');
        } else {
            span.classList.remove('current-day');
        }
    });
}

// Fungsi untuk menampilkan status
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status ${type}`;
}

// Fungsi untuk menghasilkan jadwal menggunakan algoritma backtracking
function generateSchedule() {
    if (courses.length === 0) {
        showStatus('Tambahkan minimal satu mata kuliah terlebih dahulu!', 'error');
        return;
    }
    
    // Inisialisasi struktur jadwal
    const schedule = initializeSchedule();
    
    // Jalankan algoritma backtracking
    const result = backtrackingSchedule(courses, schedule, 0);
    
    if (result) {
        // Tampilkan jadwal
        displaySchedule(schedule);
        showStatus(`Jadwal berhasil dibuat! Semua ${courses.length} mata kuliah terjadwal tanpa bentrok.`, 'success');
    } else {
        // Tampilkan pesan error
        clearScheduleTable();
        showStatus('Tidak dapat membuat jadwal tanpa bentrok! Beberapa mata kuliah bentrok.', 'error');
    }
    
    // Update indikator hari
    updateDayIndicator();
    
    // Periksa apakah scroll diperlukan
    checkScrollNeeded();
}

// Fungsi untuk inisialisasi struktur jadwal
function initializeSchedule() {
    // Buat matriks 2D untuk jadwal (3 hari x waktu)
    const schedule = [];
    for (let i = 0; i < days.length; i++) {
        schedule[i] = [];
        for (let j = 0; j < timeSlots.length; j++) {
            schedule[i][j] = null; // Kosong
        }
    }
    return schedule;
}

// Algoritma backtracking untuk penjadwalan
function backtrackingSchedule(courses, schedule, index) {
    // Jika semua mata kuliah telah dijadwalkan, return true
    if (index >= courses.length) {
        return true;
    }
    
    const course = courses[index];
    const dayIndex = days.indexOf(course.day);
    const timeIndex = course.time - 1; // Karena time dimulai dari 1
    
    // Cek apakah slot waktu tersedia
    if (isTimeSlotAvailable(schedule, dayIndex, timeIndex)) {
        // Tempatkan mata kuliah di slot tersebut
        schedule[dayIndex][timeIndex] = course;
        
        // Rekursif untuk mata kuliah berikutnya
        if (backtrackingSchedule(courses, schedule, index + 1)) {
            return true;
        }
        
        // Jika gagal, backtrack (hapus penempatan)
        schedule[dayIndex][timeIndex] = null;
    }
    
    // Coba mencari slot alternatif (jika input waktu tidak tetap)
    // Untuk fleksibilitas lebih, bisa ditambahkan logika mencari slot lain
    return false;
}

// Fungsi untuk memeriksa ketersediaan slot waktu
function isTimeSlotAvailable(schedule, dayIndex, timeIndex) {
    // Cek apakah slot sudah terisi
    return schedule[dayIndex][timeIndex] === null;
}

// Fungsi untuk menampilkan jadwal ke tabel
function displaySchedule(schedule) {
    clearScheduleTable();
    
    // Isi tabel dengan data jadwal
    for (let i = 0; i < timeSlots.length; i++) {
        // Dapatkan baris yang sudah dibuat oleh clearScheduleTable
        const row = scheduleTableBody.rows[i];
        
        // Kolom untuk setiap hari (hanya 3 hari)
        for (let j = 0; j < days.length; j++) {
            const cell = row.cells[j + 1]; // +1 karena kolom pertama adalah waktu
            cell.innerHTML = '';
            
            // Jika ada mata kuliah di slot ini
            if (schedule[j][i]) {
                const course = schedule[j][i];
                const courseSlot = document.createElement('div');
                courseSlot.className = 'course-slot';
                courseSlot.style.backgroundColor = course.color;
                courseSlot.innerHTML = `
                    <strong>${course.code}</strong><br>
                    ${course.name}<br>
                    ${course.room}
                `;
                cell.appendChild(courseSlot);
            }
        }
    }
    
    // Update indikator hari
    updateDayIndicator();
    
    // Periksa apakah scroll diperlukan
    checkScrollNeeded();
}

// Fungsi untuk scroll ke kiri
function scrollLeft() {
    scheduleContainer.scrollBy({
        left: -150,
        behavior: 'smooth'
    });
}

// Fungsi untuk scroll ke kanan
function scrollRight() {
    scheduleContainer.scrollBy({
        left: 150,
        behavior: 'smooth'
    });
}

// Fungsi untuk scroll ke hari ini
function scrollToToday() {
    const today = new Date().getDay(); // 0 = Minggu, 1 = Senin, ...
    
    // Jika hari Minggu, Kamis, Jumat, Sabtu, scroll ke Senin
    let dayIndex = 0; // Default ke Senin
    
    if (today >= 1 && today <= 3) {
        // Senin=1, Selasa=2, Rabu=3
        dayIndex = today - 1;
    }
    
    // Hitung posisi scroll berdasarkan kolom hari
    // Setiap kolom hari kira-kira 180px lebar
    const scrollPosition = dayIndex * 180;
    
    scheduleContainer.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
    });
    
    // Highlight hari ini di indikator
    const daySpans = dayIndicator.querySelectorAll('span');
    daySpans.forEach((span, index) => {
        if (index === dayIndex) {
            span.classList.add('current-day');
        } else {
            span.classList.remove('current-day');
        }
    });
    
    showStatus(`Scroll ke hari ${days[dayIndex]}`, 'info');
}

// Fungsi untuk menambahkan contoh mata kuliah secara otomatis
function addExampleCourses() {
    // Contoh mata kuliah 1
    courseNameInput.value = "Algoritma dan Struktur Data";
    courseCodeInput.value = "ASD101";
    daySelect.value = "Senin";
    timeSelect.value = "1";
    roomSelect.value = "R.301";
    addCourse();
    
    // Contoh mata kuliah 2
    setTimeout(() => {
        courseNameInput.value = "Basis Data";
        courseCodeInput.value = "BD102";
        daySelect.value = "Selasa";
        timeSelect.value = "2";
        roomSelect.value = "R.302";
        addCourse();
        
        // Contoh mata kuliah 3
        setTimeout(() => {
            courseNameInput.value = "Pemrograman Web";
            courseCodeInput.value = "PW103";
            daySelect.value = "Rabu";
            timeSelect.value = "3";
            roomSelect.value = "Lab. Komputer";
            addCourse();
            
            // Contoh mata kuliah 4
            setTimeout(() => {
                courseNameInput.value = "Jaringan Komputer";
                courseCodeInput.value = "JK104";
                daySelect.value = "Senin";
                timeSelect.value = "4";
                roomSelect.value = "Lab. Jaringan";
                addCourse();
                
                // Contoh mata kuliah 5
                setTimeout(() => {
                    courseNameInput.value = "Kecerdasan Buatan";
                    courseCodeInput.value = "KA105";
                    daySelect.value = "Selasa";
                    timeSelect.value = "5";
                    roomSelect.value = "R.403";
                    addCourse();
                    
                    // Contoh mata kuliah 6
                    setTimeout(() => {
                        courseNameInput.value = "Sistem Operasi";
                        courseCodeInput.value = "SO106";
                        daySelect.value = "Rabu";
                        timeSelect.value = "6";
                        roomSelect.value = "R.305";
                        addCourse();
                        
                        // Generate jadwal otomatis
                        setTimeout(() => {
                            generateSchedule();
                            // Scroll ke hari ini
                            scrollToToday();
                        }, 300);
                    }, 100);
                }, 100);
            }, 100);
        }, 100);
    }, 100);
}

// Fungsi untuk memeriksa apakah scroll diperlukan
function checkScrollNeeded() {
    const containerWidth = scheduleContainer.clientWidth;
    const tableWidth = scheduleTable.offsetWidth;
    
    if (tableWidth <= containerWidth) {
        // Tidak perlu scroll
        scheduleContainer.classList.add('no-scroll-needed');
        scrollLeftBtn.disabled = true;
        scrollRightBtn.disabled = true;
    } else {
        // Perlu scroll
        scheduleContainer.classList.remove('no-scroll-needed');
        scrollLeftBtn.disabled = false;
        scrollRightBtn.disabled = false;
    }
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    clearScheduleTable();
    
    // Tambahkan beberapa contoh data
    addExampleCourses();
    
    // Update indikator hari
    updateDayIndicator();
    
    // Periksa apakah scroll diperlukan
    checkScrollNeeded();
    
    // Tambahkan event listener untuk resize window
    window.addEventListener('resize', checkScrollNeeded);
});