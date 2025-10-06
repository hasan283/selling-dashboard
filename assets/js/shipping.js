// tracking data
const trackingData = {
    'C023': {
        id: 'C023',
        status: 'delivered',
        statusText: 'Delivered',
        date: '25 February 2025',
        time: '18:00 PM',
        items: '2 items',
        from: 'Jakarta, Indonesia',
        to: 'Bandung, Indonesia',
        courier: 'Joko Wiroso',
        weight: '1.2 kg',
        distance: '150 km',
        deliveryTime: 'Delivered',
        coordinates: [[-6.9175, 107.6191], [-6.2088, 106.8456]], // Bandung to Jakarta
        timeline: [
            { title: 'Package delivered', time: 'February 25, 2025 • 18:00 PM', location: 'Bandung, Indonesia', completed: true },
            { title: 'Package out for delivery', time: 'February 25, 2025 • 08:00 AM', location: 'Bandung, Indonesia', completed: true },
            { title: 'Package in transit', time: 'February 24, 2025 • 15:30 PM', location: 'Jakarta, Indonesia', completed: true },
            { title: 'Package shipped', time: 'February 24, 2025 • 10:00 AM', location: 'Jakarta, Indonesia', completed: true }
        ]
    },
    'C024': {
        id: 'C024',
        status: 'transit',
        statusText: 'In transit',
        date: '25 February 2025',
        time: '18:00 PM',
        items: '2 items',
        from: 'Jakarta, Indonesia',
        to: 'Bandung, Indonesia',
        courier: 'Joko Wiroso',
        weight: '29.86 kg',
        distance: '153.4 km',
        deliveryTime: '2 hours 22 minutes',
        coordinates: [[-6.2088, 106.8456], [-6.9175, 107.6191]], // Jakarta to Bandung
        timeline: [
            { title: 'Package in transit', time: 'February 19, 2025 • 21:29 PM', location: 'Purwakarta, Indonesia', completed: true },
            { title: 'Package in transit', time: 'February 19, 2025 • 19:45 PM', location: 'Bekasi, Indonesia', completed: true },
            { title: 'Package being checked', time: 'February 19, 2025 • 18:49 PM', location: 'Jakarta, Indonesia', completed: true },
            { title: 'Package shipped', time: 'February 19, 2025 • 18:49 PM', location: 'Jakarta, Indonesia', completed: true }
        ]
    },
    'C025': {
        id: 'C025',
        status: 'pending',
        statusText: 'Pending',
        date: '26 February 2025',
        time: '09:00 AM',
        items: '1 item',
        from: 'Jakarta, Indonesia',
        to: 'Surabaya, Indonesia',
        courier: 'Ahmad Rizki',
        weight: '0.8 kg',
        distance: '680 km',
        deliveryTime: 'Pending pickup',
        coordinates: [[-6.2088, 106.8456], [-7.2575, 112.7521]], // Jakarta to Surabaya
        timeline: [
            { title: 'Order placed', time: 'February 26, 2025 • 09:00 AM', location: 'Jakarta, Indonesia', completed: true },
            { title: 'Awaiting pickup', time: 'Pending', location: 'Jakarta, Indonesia', completed: false }
        ]
    },
    'C026': {
        id: 'C026',
        status: 'transit',
        statusText: 'In transit',
        date: '27 February 2025',
        time: '14:30 PM',
        items: '3 items',
        from: 'Bandung, Indonesia',
        to: 'Yogyakarta, Indonesia',
        courier: 'Siti Nurhaliza',
        weight: '2.5 kg',
        distance: '420 km',
        deliveryTime: '6 hours',
        coordinates: [[-6.9175, 107.6191], [-7.7956, 110.3695]], // Bandung to Yogyakarta
        timeline: [
            { title: 'Package in transit', time: 'February 27, 2025 • 14:30 PM', location: 'Cirebon, Indonesia', completed: true },
            { title: 'Package shipped', time: 'February 27, 2025 • 08:00 AM', location: 'Bandung, Indonesia', completed: true }
        ]
    },
    'C027': {
        id: 'C027',
        status: 'delivered',
        statusText: 'Delivered',
        date: '24 February 2025',
        time: '16:45 PM',
        items: '1 item',
        from: 'Surabaya, Indonesia',
        to: 'Malang, Indonesia',
        courier: 'Budi Santoso',
        weight: '1.8 kg',
        distance: '90 km',
        deliveryTime: 'Delivered',
        coordinates: [[-7.2575, 112.7521], [-7.9666, 112.6326]], // Surabaya to Malang
        timeline: [
            { title: 'Package delivered', time: 'February 24, 2025 • 16:45 PM', location: 'Malang, Indonesia', completed: true },
            { title: 'Package out for delivery', time: 'February 24, 2025 • 09:00 AM', location: 'Malang, Indonesia', completed: true },
            { title: 'Package shipped', time: 'February 23, 2025 • 15:00 PM', location: 'Surabaya, Indonesia', completed: true }
        ]
    }
};

let map;
let currentMarkers = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeMap();
    renderTrackingList();
    setupSearch();
});

function initializeMap() {
    map = L.map('map').setView([-6.2088, 106.8456], 7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
}

function renderTrackingList() {
    const listContainer = document.getElementById('trackingList');
    listContainer.innerHTML = '';

    Object.values(trackingData).forEach(item => {
        const trackingItem = createTrackingItem(item);
        listContainer.appendChild(trackingItem);
    });
}

function createTrackingItem(data) {
    const div = document.createElement('div');
    div.className = 'tracking-item';
    div.dataset.trackingId = data.id;

    const statusClass = `status-${data.status}`;
    const iconClass = `icon-${data.status}`;

    div.innerHTML = `
                <div class="d-flex align-items-center">
                    <div class="tracking-icon ${iconClass}">
                        ${data.status === 'delivered' ? '<i class="fas fa-check"></i>' :
            data.status === 'transit' ? '<i class="fas fa-truck"></i>' :
                '<i class="fas fa-clock"></i>'}
                    </div>
                    <div class="flex-grow-1">
                        <div class="tracking-id">#${data.id}</div>
                        <div class="tracking-status ${statusClass}">${data.statusText}</div>
                        <div class="tracking-details">
                            <div>Package arrived on</div>
                            <div><strong>${data.date}</strong></div>
                            <div>Time: ${data.time}</div>
                            <div>Total Item: ${data.items}</div>
                        </div>
                    </div>
                </div>
            `;

    div.addEventListener('click', () => selectTrackingItem(data.id));
    return div;
}

function selectTrackingItem(trackingId) {
    // Remove active class from all items
    document.querySelectorAll('.tracking-item').forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to selected item
    const selectedItem = document.querySelector(`[data-tracking-id="${trackingId}"]`);
    if (selectedItem) {
        selectedItem.classList.add('active');
    }

    // Update map and details panel
    const data = trackingData[trackingId];
    if (data) {
        updateMapWithTracking(data);
        updateTrackingPanel(data);
    }
}

function updateMapWithTracking(data) {
    // Clear existing markers
    currentMarkers.forEach(marker => map.removeLayer(marker));
    currentMarkers = [];

    if (data.coordinates && data.coordinates.length >= 2) {
        // Add markers for origin and destination
        const originMarker = L.marker(data.coordinates[0])
            .bindPopup(`<b>Origin</b><br>${data.from}`)
            .addTo(map);

        const destMarker = L.marker(data.coordinates[1])
            .bindPopup(`<b>Destination</b><br>${data.to}`)
            .addTo(map);

        currentMarkers.push(originMarker, destMarker);

        // Draw route line
        const routeLine = L.polyline(data.coordinates, {
            color: '#2196f3',
            weight: 4,
            opacity: 0.7
        }).addTo(map);

        currentMarkers.push(routeLine);

        // Fit map to show the route
        const group = new L.featureGroup(currentMarkers);
        map.fitBounds(group.getBounds().pad(0.1));
    }
}

function updateTrackingPanel(data) {
    const panel = document.getElementById('trackingInfoPanel');

    const progressPercentage = data.status === 'delivered' ? 100 :
        data.status === 'transit' ? 60 : 20;

    panel.innerHTML = `
                <div class="live-tracking-badge">
                    <i class="fas fa-circle text-success" style="font-size: 8px;"></i>
                    Live shipment tracking
                </div>

                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <strong>Tracking ID: #${data.id}</strong>
                        <div class="text-muted small">Shipping Status: ${data.statusText}</div>
                    </div>
                    <div class="text-end">
                        <div class="small text-muted">Distance</div>
                        <div><strong>${data.distance}</strong></div>
                    </div>
                </div>

                <div class="row mb-3">
                    <div class="col-6">
                        <div class="small text-muted">From</div>
                        <div><strong>${data.from}</strong></div>
                    </div>
                    <div class="col-6">
                        <div class="small text-muted">To</div>
                        <div><strong>${data.to}</strong></div>
                    </div>
                </div>

                <div class="tracking-progress">
                    <div class="progress-dot ${data.status === 'pending' ? 'inactive' : ''}"></div>
                    <div class="progress-line">
                        <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                    <div class="progress-dot ${data.status !== 'delivered' ? 'inactive' : ''}"></div>
                </div>

                <div class="row mb-3">
                    <div class="col-6">
                        <div class="small text-muted">Package shipped</div>
                        <div class="small">${data.timeline[data.timeline.length - 1].time}</div>
                    </div>
                    <div class="col-6 text-end">
                        <div class="small text-muted">Est. package arrival</div>
                        <div class="small">${data.status === 'delivered' ? data.date + ' • ' + data.time : 'Est. delivery time'}</div>
                    </div>
                </div>

                <div class="distance-info">
                    <div class="info-row">
                        <span class="info-label">Est. delivery time</span>
                        <span class="info-value">${data.deliveryTime}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Total weight</span>
                        <span class="info-value">${data.weight}</span>
                    </div>
                </div>

                <div class="courier-info">
                    <div class="courier-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="flex-grow-1">
                        <div class="small text-muted">Courier</div>
                        <div><strong>${data.courier}</strong></div>
                    </div>
                    <div class=" d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary me-2">
                            <i class="fas fa-phone"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-primary">
                            <i class="fas fa-comment"></i>
                        </button>
                    </div>
                </div>

                <div class="tracking-timeline">
                    <h6 class="mb-3">Tracking Timeline</h6>
                    ${data.timeline.map(item => `
                        <div class="timeline-item">
                            <div class="timeline-dot ${item.completed ? 'completed' : ''}"></div>
                            <div class="timeline-content">
                                <div class="timeline-title">${item.title}</div>
                                <div class="timeline-time">${item.time}</div>
                                <div class="timeline-time">${item.location}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const trackingItems = document.querySelectorAll('.tracking-item');

        trackingItems.forEach(item => {
            const trackingId = item.dataset.trackingId.toLowerCase();
            if (trackingId.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Auto-select first item on load
setTimeout(() => {
    selectTrackingItem('C024');
}, 500);