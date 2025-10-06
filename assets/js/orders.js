// Orders data (mocked database)
const orders = [
    // Each object represents an order with its details
    {
        id: 1,
        orderId: "#1002",
        item: "iPhone 15 Pro",
        category: "Electronics - Small",
        image: "./assets/images/products/iPhone-15-Pro.jpg",
        status: "pending",
        quantity: 3,
        unitPrice: 120.00
    },
    {
        id: 2,
        orderId: "#1004",
        item: "ASUS ZenBook",
        category: "Electronics - Large",
        image: "./assets/images/products/ASUS-ZenBook.jpg",
        status: "completed",
        quantity: 1,
        unitPrice: 899.99
    },
    {
        id: 3,
        orderId: "#1007",
        item: "Modern Toaster",
        category: "Kitchen - Small",
        image: "./assets/images/products/Modern-Toaster.jpg",
        status: "pending",
        quantity: 2,
        unitPrice: 45.99
    },
    {
        id: 4,
        orderId: "#1009",
        item: "Kindle Paperwhite",
        category: "Electronics - Large",
        image: "./assets/images/products/Kindle-Paperwhite.jpg",
        status: "completed",
        quantity: 2,
        unitPrice: 139.99
    },
    {
        id: 5,
        orderId: "#1011",
        item: "Wireless Headphones",
        category: "Electronics - Small",
        image: "./assets/images/products/Wireless-Headphones.jpg",
        status: "canceled",
        quantity: 1,
        unitPrice: 199.99
    },
    {
        id: 6,
        orderId: "#1013",
        item: "Smart Watch",
        category: "Electronics - Small",
        image: "./assets/images/products/Smart-Watch.jpg",
        status: "undefined",
        quantity: 1,
        unitPrice: 299.99
    },
    {
        id: 7,
        orderId: "#1015",
        item: "Gaming Laptop",
        category: "Electronics - Large",
        image: "./assets/images/products/Gaming-Laptop.jpg",
        status: "pending",
        quantity: 1,
        unitPrice: 1299.99
    },
    {
        id: 8,
        orderId: "#1018",
        item: "Coffee Machine",
        category: "Kitchen - Small",
        image: "./assets/images/products/Coffee-Machine.jpg",
        status: "canceled",
        quantity: 1,
        unitPrice: 249.99
    },
    {
        id: 9,
        orderId: "#1022",
        item: "Wireless Headphones",
        category: "Electronics - Small",
        image: "./assets/images/products/Wireless-Headphones.jpg",
        status: "undefined",
        quantity: 1,
        unitPrice: 249.99
    },
    {
        id: 10,
        orderId: "#1024",
        item: "Modern Toaster",
        category: "Kitchen - Small",
        image: "./assets/images/products/Modern-Toaster.jpg",
        status: "canceled",
        quantity: 1,
        unitPrice: 249.99
    }
];

// Current filter and search state
let currentFilter = 'all';
let searchTerm = '';

// Constants
const TAX_RATE = 0.08;         // 8% tax
const DISCOUNT_RATE = 0.10;    // 10% discount
const SHIPPING_COST = 20.00;   // Fixed shipping

// Calculate totals (subtotal, discount, tax, and grand total) for an order
function calculateOrderTotals(order) {
    const subtotal = order.unitPrice * order.quantity;
    const discount = subtotal * DISCOUNT_RATE;
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * TAX_RATE;
    const totalAmount = afterDiscount + tax + SHIPPING_COST;

    return {
        subtotal,
        discount,
        tax,
        totalAmount
    };
}

// Update dashboard statistics (total orders, total items, etc.)
function updateStats() {
    const totalOrders = orders.length;
    const totalItems = orders.reduce((sum, order) => sum + order.quantity, 0);
    const fulfilledOrders = orders.filter(order => order.status === 'completed').length;
    const returnOrders = orders.filter(order => order.status === 'canceled').length;

    // Display values in the corresponding HTML elements
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('fulfilledOrders').textContent = fulfilledOrders;
    document.getElementById('returnOrders').textContent = returnOrders;
}

// Render orders in table format
function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; // Clear previous content

    data.forEach(order => {
        const totals = calculateOrderTotals(order);

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${order.orderId}</strong></td>
            <td>
                <div class="product-info">
                    <img src="${order.image}" alt="${order.item}" class="product-image">
                    <div class="product-details">
                        <h4>${order.item}</h4>
                        <p>${order.category}</p>
                    </div>
                </div>
            </td>
            <td><span class="status ${order.status}">${order.status}</span></td>
            <td>${order.quantity}</td>
            <td>$${order.unitPrice.toFixed(2)}</td>
            <td>$${totals.tax.toFixed(2)}</td>
            <td>$${totals.totalAmount.toFixed(2)}</td>
            <td>
                <div class="action-btns">
                    <button class="btn1 check" onclick="checkOrder(${order.id})" title="Check"><i class="fa-solid fa-check"></i></button>
                    <button class="btn2 download" onclick="downloadInvoice(${order.id})" title="Download"><i class="fa-solid fa-download"></i></button>
                    <button class="btn3 delete" onclick="deleteOrder(${order.id})" title="Delete"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Show message if no orders matched the filter/search
    if (data.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td colspan="8" style="text-align: center; padding: 40px; color: #6c757d;">
                No orders found matching your search criteria.
            </td>
        `;
        tbody.appendChild(row);
    }
}

// Filter orders based on status and search term
function getFilteredOrders() {
    let filteredOrders = orders;

    // Filter by status if not "all"
    if (currentFilter !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.status === currentFilter);
    }

    // Filter by search term
    if (searchTerm) {
        filteredOrders = filteredOrders.filter(order =>
            order.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.orderId.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    return filteredOrders;
}

// Handle tab click for filtering orders
function filterOrders(status) {
    currentFilter = status;
    const filteredOrders = getFilteredOrders();
    renderTable(filteredOrders);
}

// Handle search input
function searchOrders(term) {
    searchTerm = term;
    const filteredOrders = getFilteredOrders();
    renderTable(filteredOrders);
}

// Mark an order as completed
function checkOrder(id) {
    const order = orders.find(o => o.id === id);
    if (order && order.status === 'pending') {
        order.status = 'completed';
        renderTable(getFilteredOrders());
        updateStats();
        alert(`Order ${order.orderId} marked as completed!`);
    } else if (order && order.status === 'completed') {
        alert(`Order ${order.orderId} is already completed!`);
    }
}

// Show invoice in modal and simulate download
function downloadInvoice(id) {
    const order = orders.find(o => o.id === id);
    if (order) {
        const totals = calculateOrderTotals(order);

        // Update modal content
        document.getElementById('modalOrderId').textContent = `Order ${order.orderId}`;
        document.getElementById('modalItemName').textContent = `${order.item} - ${order.category}`;
        document.getElementById('modalUnitPrice').textContent = `$${order.unitPrice.toFixed(2)}`;
        document.getElementById('modalQuantity').textContent = order.quantity;
        document.getElementById('modalSubtotal').textContent = `$${totals.subtotal.toFixed(2)}`;
        document.getElementById('modalDiscount').textContent = `-$${totals.discount.toFixed(2)}`;
        document.getElementById('modalShipping').textContent = `$${SHIPPING_COST.toFixed(2)}`;
        document.getElementById('modalTax').textContent = `$${totals.tax.toFixed(2)}`;
        document.getElementById('modalTotal').textContent = `$${totals.totalAmount.toFixed(2)}`;

        // Set invoice button
        const downloadBtn = document.getElementById('downloadInvoiceBtn');
        downloadBtn.textContent = `Download Invoice for ${order.orderId}`;
        downloadBtn.onclick = () => {
            alert(`Invoice for ${order.orderId} downloaded successfully!`);
            document.getElementById('paymentModal').style.display = 'none';
        };

        // Show modal
        document.getElementById('paymentModal').style.display = 'block';
    }
}

// Delete an order
function deleteOrder(id) {
    const order = orders.find(o => o.id === id);
    if (order && confirm(`Are you sure you want to delete order ${order.orderId}?`)) {
        const index = orders.findIndex(o => o.id === id);
        if (index > -1) {
            orders.splice(index, 1); // Remove from array
            renderTable(getFilteredOrders());
            updateStats();
            alert(`Order ${order.orderId} deleted successfully!`);
        }
    }
}

// Initial setup on page load
document.addEventListener('DOMContentLoaded', function () {
    updateStats();       // Update dashboard counts
    renderTable(orders); // Show all orders initially

    // Tab event listeners
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            filterOrders(this.dataset.status);
        });
    });

    // Modal close functionality
    const modal = document.getElementById('paymentModal');
    const closeBtn = document.querySelector('.close');

    closeBtn.addEventListener('click', function () {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Search input event listener
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function () {
        searchOrders(this.value);
    });
});
