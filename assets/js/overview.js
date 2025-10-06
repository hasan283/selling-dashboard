// Ticket Chart
const ticketCtx = document.getElementById('ticketChart').getContext('2d');
let ticketChart = new Chart(ticketCtx, {
    type: 'bar',
    data: {
        labels: ['16 Jun', '16 Jun', '20 Jun', '27 Jun', '04 Jul', '11 Jul'],
        datasets: [{
            label: 'Completed',
            data: [9000, 4000, 2000, 6000, 4200, 3800],
            backgroundColor: '#00ff7f',
            borderRadius: 5
        }, {
            label: 'Cancelled',
            data: [1800, 2200, 2800, 3200, 3000, 2800],
            backgroundColor: '#fd2f2f',
            borderRadius: 5
        }, {
            label: 'Received',
            data: [14000, 16500, 12000, 18000, 16500, 15000],
            backgroundColor: '#130954',
            borderRadius: 5
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 20000,
                ticks: {
                    callback: function (value) {
                        return value >= 1000 ? (value / 1000) + 'K' : value;
                    }
                }
            }
        }
    }
});

// User Growth Chart
const userGrowthCtx = document.getElementById('userGrowthChart').getContext('2d');
const userGrowthChart = new Chart(userGrowthCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Users',
            data: [30, 35, 45, 60, 55, 70],
            borderColor: '#1801a7',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#1801a7',
            pointBorderColor: '#fff',
            pointBorderWidth: 3,
            pointRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                    callback: function (value) {
                        return value + 'K';
                    }
                }
            }
        }
    }
});

// Update chart function
function updateChart(period) {
    // Update active button
    document.querySelectorAll('.time-filter .btn').forEach(btn => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline-secondary');
    });
    event.target.classList.remove('btn-outline-secondary');
    event.target.classList.add('btn-primary');

    // Here you would typically update the chart data based on the selected period
    // For demo purposes, we'll just show the current data
    console.log('Chart updated for period:', period);
}

// Animate progress bars on load
window.addEventListener('load', function () {
    const progressBars = document.querySelectorAll('.custom-progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
});

// Add hover effects to metric cards
document.querySelectorAll('.metric-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});