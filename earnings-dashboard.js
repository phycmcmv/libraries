// Financial Dashboard - Main JavaScript

// Data Storage
let financialData = [];
let chart = null;

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    initializeChart();
    updateDashboard();
    setupFormHandler();

    // Set default date range to last 12 months
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 12);

    document.getElementById('endDate').valueAsDate = endDate;
    document.getElementById('startDate').valueAsDate = startDate;
});

// Load data from localStorage
function loadData() {
    const stored = localStorage.getItem('financialData');
    if (stored) {
        financialData = JSON.parse(stored);
    } else {
        // Initialize with sample data
        financialData = generateSampleData();
        saveData();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('financialData', JSON.stringify(financialData));
}

// Generate sample data for demonstration
function generateSampleData() {
    const data = [];
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 11);

    for (let i = 0; i < 12; i++) {
        const date = new Date(startDate);
        date.setMonth(date.getMonth() + i);

        const revenue = 100000 + Math.random() * 50000;
        const grossMargin = 60 + Math.random() * 15;
        const rndSpend = 15000 + Math.random() * 5000;
        const sgaSpend = 25000 + Math.random() * 10000;

        data.push({
            id: Date.now() + i,
            date: date.toISOString().split('T')[0],
            revenue: parseFloat(revenue.toFixed(2)),
            grossMargin: parseFloat(grossMargin.toFixed(2)),
            rndSpend: parseFloat(rndSpend.toFixed(2)),
            sgaSpend: parseFloat(sgaSpend.toFixed(2)),
            notes: `Period ${i + 1}`
        });
    }

    return data;
}

// Calculate derived metrics for an entry
function calculateMetrics(entry) {
    const grossProfit = entry.revenue * (entry.grossMargin / 100);
    const operatingIncome = grossProfit - entry.rndSpend - entry.sgaSpend;
    const netIncome = operatingIncome * 0.85; // Simplified: assuming 15% tax

    return {
        ...entry,
        grossProfit: parseFloat(grossProfit.toFixed(2)),
        operatingIncome: parseFloat(operatingIncome.toFixed(2)),
        netIncome: parseFloat(netIncome.toFixed(2))
    };
}

// Get filtered data based on date range
function getFilteredData() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    let filtered = [...financialData];

    if (startDate) {
        filtered = filtered.filter(entry => entry.date >= startDate);
    }

    if (endDate) {
        filtered = filtered.filter(entry => entry.date <= endDate);
    }

    return filtered.map(calculateMetrics);
}

// Update dashboard summary cards and table
function updateDashboard() {
    const data = getFilteredData();

    // Calculate summary statistics
    const totalRevenue = data.reduce((sum, entry) => sum + entry.revenue, 0);
    const avgGrossMargin = data.length > 0
        ? data.reduce((sum, entry) => sum + entry.grossMargin, 0) / data.length
        : 0;
    const totalOperatingIncome = data.reduce((sum, entry) => sum + entry.operatingIncome, 0);
    const totalNetIncome = data.reduce((sum, entry) => sum + entry.netIncome, 0);

    // Update summary cards
    document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('avgGrossMargin').textContent = avgGrossMargin.toFixed(1) + '%';
    document.getElementById('totalOperatingIncome').textContent = formatCurrency(totalOperatingIncome);
    document.getElementById('totalNetIncome').textContent = formatCurrency(totalNetIncome);

    // Update table
    updateTable(data);

    // Update chart
    updateChart(data);
}

// Update data table
function updateTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    // Sort by date descending
    const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));

    sorted.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${formatDate(entry.date)}</td>
            <td>${formatCurrency(entry.revenue)}</td>
            <td>${entry.grossMargin.toFixed(1)}%</td>
            <td>${formatCurrency(entry.rndSpend)}</td>
            <td>${formatCurrency(entry.sgaSpend)}</td>
            <td class="${entry.operatingIncome >= 0 ? 'positive' : 'negative'}">
                ${formatCurrency(entry.operatingIncome)}
            </td>
            <td class="${entry.netIncome >= 0 ? 'positive' : 'negative'}">
                ${formatCurrency(entry.netIncome)}
            </td>
            <td>${entry.notes || '-'}</td>
            <td>
                <button class="delete-btn" onclick="deleteEntry(${entry.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize Chart.js chart
function initializeChart() {
    const ctx = document.getElementById('financialChart').getContext('2d');

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'Revenue',
                    data: [],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Operating Income',
                    data: [],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Net Income',
                    data: [],
                    borderColor: '#764ba2',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += formatCurrency(context.parsed.y);
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

// Update chart with data
function updateChart(data) {
    if (!chart) return;

    const metricView = document.getElementById('metricView').value;

    // Sort by date ascending for chart
    const sorted = data.sort((a, b) => new Date(a.date) - new Date(b.date));

    const labels = sorted.map(entry => formatDate(entry.date));

    // Configure datasets based on selected view
    let datasets = [];

    if (metricView === 'all' || metricView === 'revenue') {
        datasets.push({
            label: 'Revenue',
            data: sorted.map(entry => entry.revenue),
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            tension: 0.4
        });
    }

    if (metricView === 'all' || metricView === 'grossMargin') {
        datasets.push({
            label: 'Gross Profit',
            data: sorted.map(entry => entry.grossProfit),
            borderColor: '#17a2b8',
            backgroundColor: 'rgba(23, 162, 184, 0.1)',
            tension: 0.4
        });
    }

    if (metricView === 'all' || metricView === 'expenses') {
        datasets.push({
            label: 'R&D Spend',
            data: sorted.map(entry => entry.rndSpend),
            borderColor: '#ffc107',
            backgroundColor: 'rgba(255, 193, 7, 0.1)',
            tension: 0.4
        });
        datasets.push({
            label: 'SG&A Spend',
            data: sorted.map(entry => entry.sgaSpend),
            borderColor: '#fd7e14',
            backgroundColor: 'rgba(253, 126, 20, 0.1)',
            tension: 0.4
        });
    }

    if (metricView === 'all' || metricView === 'operating') {
        datasets.push({
            label: 'Operating Income',
            data: sorted.map(entry => entry.operatingIncome),
            borderColor: '#28a745',
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            tension: 0.4
        });
    }

    if (metricView === 'all' || metricView === 'net') {
        datasets.push({
            label: 'Net Income',
            data: sorted.map(entry => entry.netIncome),
            borderColor: '#764ba2',
            backgroundColor: 'rgba(118, 75, 162, 0.1)',
            tension: 0.4
        });
    }

    chart.data.labels = labels;
    chart.data.datasets = datasets;
    chart.update();
}

// Setup form submission handler
function setupFormHandler() {
    document.getElementById('entryForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const entry = {
            id: Date.now(),
            date: document.getElementById('entryDate').value,
            revenue: parseFloat(document.getElementById('entryRevenue').value),
            grossMargin: parseFloat(document.getElementById('entryGrossMargin').value),
            rndSpend: parseFloat(document.getElementById('entryRnD').value),
            sgaSpend: parseFloat(document.getElementById('entrySGA').value),
            notes: document.getElementById('entryNotes').value
        };

        financialData.push(entry);
        saveData();
        updateDashboard();

        // Reset form
        this.reset();

        // Show success message
        alert('Financial entry added successfully!');
    });
}

// Delete entry
function deleteEntry(id) {
    if (confirm('Are you sure you want to delete this entry?')) {
        financialData = financialData.filter(entry => entry.id !== id);
        saveData();
        updateDashboard();
    }
}

// Apply filters
function applyFilters() {
    updateDashboard();
}

// Reset filters
function resetFilters() {
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    document.getElementById('metricView').value = 'all';
    updateDashboard();
}

// Export to CSV
function exportToCSV() {
    const data = getFilteredData();

    // CSV headers
    const headers = [
        'Date',
        'Revenue',
        'Gross Margin %',
        'Gross Profit',
        'R&D Spend',
        'SG&A Spend',
        'Operating Income',
        'Net Income',
        'Notes'
    ];

    // CSV rows
    const rows = data.map(entry => [
        entry.date,
        entry.revenue,
        entry.grossMargin,
        entry.grossProfit,
        entry.rndSpend,
        entry.sgaSpend,
        entry.operatingIncome,
        entry.netIncome,
        entry.notes || ''
    ]);

    // Combine headers and rows
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `financial-data-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Utility: Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Utility: Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Listen for metric view changes
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('metricView').addEventListener('change', function() {
        updateDashboard();
    });
});
