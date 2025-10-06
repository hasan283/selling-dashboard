// Search functionality
document.getElementById('searchInput').addEventListener('input', function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#userTableBody tr');

    // Create array of rows with their match status
    const rowsArray = Array.from(rows).map(row => {
        const name = row.querySelector('.user-name').textContent.toLowerCase();
        const isMatch = name.includes(searchTerm);
        const startsWithMatch = name.startsWith(searchTerm);

        return {
            element: row,
            isMatch: isMatch,
            startsWithMatch: startsWithMatch,
            name: name
        };
    });

    // Sort: exact matches first, then other matches, then non-matches (hidden)
    rowsArray.sort((a, b) => {
        if (a.startsWithMatch && !b.startsWithMatch) return -1;
        if (!a.startsWithMatch && b.startsWithMatch) return 1;
        if (a.isMatch && !b.isMatch) return -1;
        if (!a.isMatch && b.isMatch) return 1;
        return 0;
    });

    // Show/hide and reorder rows
    const tbody = document.getElementById('userTableBody');
    rowsArray.forEach(item => {
        if (item.isMatch) {
            item.element.style.display = '';
            tbody.appendChild(item.element); // Move to end (reorder)
        } else {
            item.element.style.display = 'none';
        }
    });
});

// Modal functionality
const modal = document.getElementById('userModal');
const closeBtn = document.querySelector('.close');

function openModal(button) {
    const row = button.closest('tr');
    const userData = row.querySelector('.user-data');

    // Get basic user data
    const photo = userData.querySelector('.data-photo').textContent;
    const name = userData.querySelector('.data-name').textContent;
    const role = userData.querySelector('.data-role').textContent;
    const mobile = userData.querySelector('.data-mobile').textContent;
    const email = userData.querySelector('.data-email').textContent;

    // Set basic data
    document.getElementById('modalPhoto').src = photo;
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalRole').textContent = role;
    document.getElementById('modalMobile').textContent = mobile;
    document.getElementById('modalEmail').textContent = email;
    modal.style.display = 'block';
}

closeBtn.addEventListener('click', function () {
    modal.style.display = 'none';
});

window.addEventListener('click', function (event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});


// Permanence Section
document.addEventListener('DOMContentLoaded', function () {
    // Animation function for progress circles
    function animateProgress() {
        const progressRings = document.querySelectorAll('.progress-ring');
        const progressTexts = document.querySelectorAll('.progress-text');

        progressRings.forEach((ring, index) => {
            const percentage = parseInt(progressTexts[index].textContent);
            const circumference = 2 * Math.PI * 52; // r = 52
            const offset = circumference - (percentage / 100) * circumference;

            // Animate the circle
            setTimeout(() => {
                ring.style.strokeDashoffset = offset;

                // Animate the percentage counter
                animateCounter(progressTexts[index], percentage);
            }, index * 200);
        });
    }

    // Counter animation function
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + '%';
        }, 40);
    }

    // Intersection Observer for triggering animation when in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgress();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(document.querySelector('.performance-section'));

    // Add hover effects
    const cards = document.querySelectorAll('.progress-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});