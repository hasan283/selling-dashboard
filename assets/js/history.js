// order data
const orders = [
    {
        id: '#2632',
        name: 'Brooklyn Zoo',
        payment: 'Cash',
        timeRemaining: '13 min',
        type: 'Delivery',
        status: 'Delivered',
        total: '$12.00',
        avatar: 'BZ'
    },
    {
        id: '#2633',
        name: 'Alice Krejčová',
        payment: 'Paid',
        timeRemaining: '49 min',
        type: 'Completed',
        status: 'Completed',
        total: '$14.00',
        avatar: 'AK'
    },
    {
        id: '#2634',
        name: 'Jurriaan van',
        payment: 'Cash',
        timeRemaining: '07 min',
        type: 'Delivery',
        status: 'Cancelled',
        total: '$18.00',
        avatar: 'JV'
    },
    {
        id: '#2635',
        name: 'Ya Chin-Ho',
        payment: 'Paid',
        timeRemaining: '49 min',
        type: 'Completed',
        status: 'Completed',
        total: '$26.00',
        avatar: 'YC'
    },
    {
        id: '#2636',
        name: 'Shaamikh Al',
        payment: 'Cash',
        timeRemaining: '13 min',
        type: 'Delivery',
        status: 'Delivered',
        total: '$08.00',
        avatar: 'SA'
    },
    {
        id: '#2637',
        name: 'Niek Bove',
        payment: 'Paid',
        timeRemaining: '00 min',
        type: 'Completed',
        status: 'Cancelled',
        total: '$15.00',
        avatar: 'NB'
    },
    {
        id: '#2638',
        name: 'Uruewa Himona',
        payment: 'Cash',
        timeRemaining: '15 min',
        type: 'Delivery',
        status: 'Delivered',
        total: '$19.00',
        avatar: 'UH'
    }
];

// Avatar colors based on name
const avatarColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
];

function getAvatarColor(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarColors[Math.abs(hash) % avatarColors.length];
}

function getStatusBadge(status) {
    const statusClasses = {
        'Delivered': 'status-delivered',
        'Completed': 'status-Completed',
        'Cancelled': 'status-cancelled'
    };

    const statusIcons = {
        'Delivered': 'fas fa-circle',
        'Completed': 'fas fa-circle',
        'Cancelled': 'fas fa-circle'
    };

    return `<span class="status-badge ${statusClasses[status]}">
                <i class="${statusIcons[status]}"></i>
                ${status}
            </span>`;
}

function createOrderRow(order) {
    const avatarColor = getAvatarColor(order.name);
    const typeClass = order.type.toLowerCase();

    return `
                <tr>
                    <td><strong>${order.id}</strong></td>
                    <td>
                        <div class="customer-info">
                            <div class="customer-avatar" style="background-color: ${avatarColor}">
                                ${order.avatar}
                            </div>
                            <p class="customer-name">${order.name}</p>
                        </div>
                    </td>
                    <td><span class="payment-method">${order.payment}</span></td>
                    <td>
                        <div class="time-remaining">
                            <i class="far fa-clock"></i>
                            ${order.timeRemaining}
                        </div>
                    </td>
                    <td><span class="order-type ${typeClass}">${order.type}</span></td>
                    <td>${getStatusBadge(order.status)}</td>
                    <td><span class="total-amount">${order.total}</span></td>
                    <td>
                        <div class="dropdown action-dropdown">
                            <button class="action-btn" type="button" data-bs-toggle="dropdown">
                                <i class="fas fa-ellipsis-v"></i>
                            </button>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="#"><i class="fas fa-eye me-2"></i>View</a></li>
                                <li><a class="dropdown-item" href="#"><i class="fas fa-edit me-2"></i>Edit</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item text-danger" href="#"><i class="fas fa-undo me-2"></i>Refund</a></li>
                                <li><a class="dropdown-item" href="#"><i class="fas fa-envelope me-2"></i>Message</a></li>
                            </ul>
                        </div>
                    </td>
                </tr>
            `;
}

function populateTable(containerId, filterFn = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const filteredOrders = filterFn ? orders.filter(filterFn) : orders;
    container.innerHTML = filteredOrders.map(createOrderRow).join('');
}

// Populate tables
function initializeTables() {
    populateTable('ordersTableBody');
    populateTable('completedOrdersBody', order =>
        order.status === 'Delivered' || order.status === 'Completed'
    );
    populateTable('deliveryOrdersBody', order =>
        order.type === 'Delivery'
    );
    populateTable('cancelledOrdersBody', order =>
        order.status === 'Cancelled'
    );
}

// Date filter functionality
function applyDateFilter() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    // Here you would typically filter orders by date
    // For demo purposes, we'll just log the selected dates
    console.log('Filter applied:', { startDate, endDate });

    // You could implement actual date filtering here
    // Example: filter orders based on actual date fields
}

// Tab switching functionality
document.addEventListener('DOMContentLoaded', function () {
    initializeTables();

    // Add date change listeners
    document.getElementById('startDate').addEventListener('change', applyDateFilter);
    document.getElementById('endDate').addEventListener('change', applyDateFilter);

    // Tab change event
    const tabTriggerList = [].slice.call(document.querySelectorAll('#orderTabs button'));
    tabTriggerList.forEach(function (tabTrigger) {
        tabTrigger.addEventListener('click', function (event) {
            console.log('Tab switched to:', event.target.textContent);
        });
    });
});

// Responsive table handling
function handleResponsiveTable() {
    const table = document.querySelector('.orders-table');
    const container = document.querySelector('.table-container');

    if (window.innerWidth <= 576) {
        table.classList.add('table-sm');
    } else {
        table.classList.remove('table-sm');
    }
}

window.addEventListener('resize', handleResponsiveTable);
window.addEventListener('load', handleResponsiveTable);