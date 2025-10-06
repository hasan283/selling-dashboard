// Customer data
let customers = [
    {
        name: "Esther Howard",
        email: "esther.howard@email.com",
        status: "Subscribed",
        location: "Great Falls, Maryland",
        orders: "2 Orders",
        amount: "$250.00",
        avatar: "EH"
    },
    {
        name: "Leslie Alexander",
        email: "leslie.alexander@email.com",
        status: "Not subscribed",
        location: "Pasadena, Oklahoma",
        orders: "3 Orders",
        amount: "$350.00",
        avatar: "LA"
    },
    {
        name: "Guy Hawkins",
        email: "guy.hawkins@email.com",
        status: "Pending",
        location: "Corona, Michigan",
        orders: "N/A",
        amount: "$0.00",
        avatar: "GH"
    },
    {
        name: "Savannah Nguyen",
        email: "savannah.nguyen@email.com",
        status: "Subscribed",
        location: "Syracuse, Connecticut",
        orders: "N/A",
        amount: "$0.00",
        avatar: "SN"
    },
    {
        name: "Bessie Cooper",
        email: "bessie.cooper@email.com",
        status: "Not subscribed",
        location: "Lansing, Illinois",
        orders: "1 Orders",
        amount: "$470.00",
        avatar: "BC"
    },
    {
        name: "Ronald Richards",
        email: "ronald.richards@email.com",
        status: "Pending",
        location: "Great Falls, Maryland",
        orders: "2 Orders",
        amount: "$250.00",
        avatar: "RR"
    },
    {
        name: "Marvin McKinney",
        email: "marvin.mckinney@email.com",
        status: "Subscribed",
        location: "Coppell, Virginia",
        orders: "2 Orders",
        amount: "$150.00",
        avatar: "MM"
    },
    {
        name: "Kathryn Murphy",
        email: "kathryn.murphy@email.com",
        status: "Not subscribed",
        location: "Lafayette, California",
        orders: "3 Orders",
        amount: "$250.00",
        avatar: "KM"
    },
    {
        name: "Eleanor Pena",
        email: "eleanor.pena@email.com",
        status: "Pending",
        location: "Corona, Michigan",
        orders: "1 Orders",
        amount: "$250.00",
        avatar: "EP"
    }
];

let filteredCustomers = [...customers];
let activeFilters = {};

// Initialize location filter options
function initializeFilters() {
    const locationSelect = document.getElementById('locationFilter');
    const locations = [...new Set(customers.map(c => c.location))];
    locations.forEach(location => {
        const option = document.createElement('option');
        option.value = location;
        option.textContent = location;
        locationSelect.appendChild(option);
    });
}

// Get status badge class
function getStatusBadgeClass(status) {
    switch (status) {
        case 'Subscribed':
            return 'status-subscribed';
        case 'Not subscribed':
            return 'status-not-subscribed';
        case 'Pending':
            return 'status-pending';
        default:
            return 'status-pending';
    }
}

// Get status icon
function getStatusIcon(status) {
    switch (status) {
        case 'Subscribed':
            return '<i class="bi bi-check-circle me-1"></i>';
        case 'Not subscribed':
            return '<i class="bi bi-x-circle me-1"></i>';
        case 'Pending':
            return '<i class="bi bi-clock me-1"></i>';
        default:
            return '<i class="bi bi-clock me-1"></i>';
    }
}

// Render customers table
function renderCustomers(customerList) {
    const tableBody = document.getElementById('customerTableBody');
    const noResults = document.getElementById('noResults');

    if (customerList.length === 0) {
        tableBody.innerHTML = '';
        noResults.classList.remove('d-none');
        return;
    }

    noResults.classList.add('d-none');

    tableBody.innerHTML = customerList.map((customer, index) => `
                <tr>
                    <td>
                        <input style="border: 1px solid #000;" type="checkbox" class="form-check-input customer-checkbox" data-index="${index}">
                    </td>
                    <td>
                        <div class="d-flex align-items-center">
                            <div class="customer-avatar">${customer.avatar}</div>
                            <div>
                                <div class="customer-name">${customer.name}</div>
                                <div class="text-muted small d-sm-none">${customer.email}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <span class="status-badge ${getStatusBadgeClass(customer.status)}">
                            ${getStatusIcon(customer.status)}${customer.status}
                        </span>
                    </td>
                    <td class="text-muted">${customer.location}</td>
                    <td class="text-muted">${customer.orders}</td>
                    <td class="fw-medium">${customer.amount}</td>
                    <td>
                        <div class="action-btns">
                            <button class="ban-btn btn1" title="Ban Customer">
                                <i class="fa-solid fa-ban"></i>
                            </button>
                            <button class="view-btn btn2" title="View Customer">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                            <button class="trash-btn btn3" title="Delete Customer">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

    // Add event listeners for checkboxes
    document.querySelectorAll('.customer-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', updateBulkActions);
    });
}

// Update customer count
function updateCustomerCount(count) {
    const customerCount = document.getElementById('customerCount');
    customerCount.textContent = `${count} customer${count !== 1 ? 's' : ''}`;
}

// Search functionality
function searchCustomers(query) {
    const searchTerm = query.toLowerCase().trim();
    applyAllFilters(searchTerm);
}

// Apply all filters
function applyAllFilters(searchTerm = '') {
    let filtered = [...customers];

    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(customer =>
            customer.name.toLowerCase().includes(searchTerm) ||
            customer.email.toLowerCase().includes(searchTerm) ||
            customer.location.toLowerCase().includes(searchTerm) ||
            customer.status.toLowerCase().includes(searchTerm) ||
            customer.orders.toLowerCase().includes(searchTerm)
        );
    }

    // Apply other filters
    if (activeFilters.status && activeFilters.status !== '') {
        filtered = filtered.filter(customer => customer.status === activeFilters.status);
    }

    if (activeFilters.location && activeFilters.location !== '') {
        filtered = filtered.filter(customer => customer.location === activeFilters.location);
    }

    if (activeFilters.orderCount && activeFilters.orderCount !== '') {
        filtered = filtered.filter(customer => {
            const orderCount = customer.orders === 'N/A' ? 0 : parseInt(customer.orders);
            switch (activeFilters.orderCount) {
                case '0': return orderCount === 0;
                case '1': return orderCount === 1;
                case '2': return orderCount === 2;
                case '3+': return orderCount >= 3;
                default: return true;
            }
        });
    }

    if (activeFilters.minAmount !== undefined || activeFilters.maxAmount !== undefined) {
        filtered = filtered.filter(customer => {
            const amount = parseFloat(customer.amount.replace('$', '').replace(',', ''));
            const min = activeFilters.minAmount || 0;
            const max = activeFilters.maxAmount || Infinity;
            return amount >= min && amount <= max;
        });
    }

    filteredCustomers = filtered;
    renderCustomers(filteredCustomers);
    updateCustomerCount(filteredCustomers.length);
}

// Apply filters from modal
function applyFilters() {
    activeFilters = {
        status: document.getElementById('statusFilter').value,
        location: document.getElementById('locationFilter').value,
        orderCount: document.getElementById('orderFilter').value,
        minAmount: parseFloat(document.getElementById('minAmount').value) || undefined,
        maxAmount: parseFloat(document.getElementById('maxAmount').value) || undefined
    };

    updateActiveFiltersDisplay();
    applyAllFilters(document.getElementById('searchInput').value);
}

// Clear all filters
function clearFilters() {
    activeFilters = {};
    document.getElementById('statusFilter').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('orderFilter').value = '';
    document.getElementById('minAmount').value = '';
    document.getElementById('maxAmount').value = '';
    updateActiveFiltersDisplay();
    applyAllFilters(document.getElementById('searchInput').value);
}

// Update active filters display
function updateActiveFiltersDisplay() {
    const container = document.getElementById('activeFilters');
    container.innerHTML = '';

    Object.entries(activeFilters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
            const badge = document.createElement('span');
            badge.className = 'filter-badge';

            let displayText = '';
            switch (key) {
                case 'status': displayText = `Status: ${value}`; break;
                case 'location': displayText = `Location: ${value}`; break;
                case 'orderCount': displayText = `Orders: ${value}`; break;
                case 'minAmount': displayText = `Min: $${value}`; break;
                case 'maxAmount': displayText = `Max: $${value}`; break;
            }

            badge.innerHTML = `${displayText} <button onclick="removeFilter('${key}')">&times;</button>`;
            container.appendChild(badge);
        }
    });
}

// Remove individual filter
function removeFilter(filterKey) {
    delete activeFilters[filterKey];
    updateActiveFiltersDisplay();
    applyAllFilters(document.getElementById('searchInput').value);
}

// Bulk actions
function bulkAction(action) {
    const selectedCheckboxes = document.querySelectorAll('.customer-checkbox:checked');
    const selectedCustomers = Array.from(selectedCheckboxes).map(cb =>
        filteredCustomers[parseInt(cb.dataset.index)]
    );

    switch (action) {
        case 'selectAll':
            document.querySelectorAll('.customer-checkbox').forEach(cb => cb.checked = true);
            document.getElementById('selectAll').checked = true;
            break;
        case 'deselectAll':
            document.querySelectorAll('.customer-checkbox').forEach(cb => cb.checked = false);
            document.getElementById('selectAll').checked = false;
            break;
        case 'copy':
            alert(`Copying ${selectedCustomers.length} customers`);
            break;
        case 'move':
            alert(`Moving ${selectedCustomers.length} customers`);
            break;
        case 'export':
            alert(`Exporting ${selectedCustomers.length} customers`);
            break;
        case 'delete':
            if (confirm(`Delete ${selectedCustomers.length} customers?`)) {
                alert(`Deleting ${selectedCustomers.length} customers`);
            }
            break;
    }
    updateBulkActions();
}

// Update bulk actions visibility
function updateBulkActions() {
    const selectedCheckboxes = document.querySelectorAll('.customer-checkbox:checked');
    const bulkActions = document.getElementById('bulkActions');
    const selectedCount = document.getElementById('selectedCount');

    if (selectedCheckboxes.length > 0) {
        bulkActions.classList.add('show');
        selectedCount.textContent = selectedCheckboxes.length;
    } else {
        bulkActions.classList.remove('show');
    }

    // Update select all checkbox
    const allCheckboxes = document.querySelectorAll('.customer-checkbox');
    const selectAllCheckbox = document.getElementById('selectAll');

    if (selectedCheckboxes.length === allCheckboxes.length && allCheckboxes.length > 0) {
        selectAllCheckbox.checked = true;
        selectAllCheckbox.indeterminate = false;
    } else if (selectedCheckboxes.length > 0) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = true;
    } else {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
    }
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', function (e) {
    searchCustomers(e.target.value);
});

document.getElementById('selectAll').addEventListener('change', function (e) {
    const checkboxes = document.querySelectorAll('.customer-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.checked = e.target.checked;
    });
    updateBulkActions();
});

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function () {
    initializeFilters();
    renderCustomers(filteredCustomers);
    updateCustomerCount(filteredCustomers.length);
});