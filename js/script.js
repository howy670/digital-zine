const darkroomBtn = document.getElementById('darkroom-toggle');
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (darkroomBtn) {
    darkroomBtn.addEventListener('click', function() {
        document.body.classList.toggle('darkroom-mode');
        
        if (document.body.classList.contains('darkroom-mode')) {
            darkroomBtn.textContent = 'Back to Daylight';
        } else {
            darkroomBtn.textContent = 'Enter Darkroom';
        }
    });
}

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active-filter'));
            this.classList.add('active-filter');

            const filterValue = this.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}




function renderDailyTrack() {
    const trackElement = document.getElementById('daily-track');
 
    if (!trackElement) return;

   
    const weeklyTracks = [
        "Sunday Spin: Bill Evans - Waltz for Debby",
        "Monday Spin: Chet Baker - I Fall In Love Too Easily",
        "Tuesday Spin: Miles Davis - Blue in Green",
        "Wednesday Spin: Ryuichi Sakamoto - Merry Christmas Mr. Lawrence",
        "Thursday Spin: John Coltrane - In A Sentimental Mood",
        "Friday Spin: João Gilberto - The Girl from Ipanema",
        "Saturday Spin: Stan Getz - Desafinado"
    ];

   
    const today = new Date().getDay();

 
    trackElement.textContent = weeklyTracks[today];
}

document.addEventListener('DOMContentLoaded', renderDailyTrack);