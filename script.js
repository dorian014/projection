// Initialize chart variable
let growthChart = null;

// Debounce function to limit how often calculations run
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Main calculation function
function calculateProjection() {
    // Get input values
    const A_ig = parseFloat(document.getElementById('igAccounts').value) || 0;
    const V_ig = parseFloat(document.getElementById('igVideos').value) || 0;
    const A_x = parseFloat(document.getElementById('xAccounts').value) || 0;
    const V_x = parseFloat(document.getElementById('xVideos').value) || 0;
    const totalDays = parseInt(document.getElementById('totalDays').value) || 30;

    // Ensure totalDays is within bounds
    const validDays = Math.min(Math.max(totalDays, 1), 365);

    // Calculate projections
    const projectionData = calculateDailyProjections(A_ig, V_ig, A_x, V_x, validDays);

    // Display results
    displaySummary(projectionData, validDays);
    displayTable(projectionData);
    displayChart(projectionData);
}

// Create debounced version of calculate function (300ms delay)
const debouncedCalculate = debounce(calculateProjection, 300);

function calculateDailyProjections(A_ig, V_ig, A_x, V_x, totalDays) {
    const data = [];
    let cumulativeTotal = 0;

    for (let day = 1; day <= totalDays; day++) {
        // Instagram calculations
        const totalIGAccounts = A_ig * day;
        const dailyIGVideos = totalIGAccounts * V_ig;

        // X calculations
        const totalXAccounts = A_x * day;
        const dailyXVideos = totalXAccounts * V_x;

        // Total daily videos
        const totalDailyVideos = dailyIGVideos + dailyXVideos;

        // Update cumulative total
        cumulativeTotal += totalDailyVideos;

        data.push({
            day: day,
            igAccounts: totalIGAccounts,
            xAccounts: totalXAccounts,
            dailyIGVideos: dailyIGVideos,
            dailyXVideos: dailyXVideos,
            totalDailyVideos: totalDailyVideos,
            cumulativeTotal: cumulativeTotal
        });
    }

    return data;
}

function calculateCumulativeVideos(A, V, days) {
    // Using the formula: (A * V * days * (days + 1)) / 2
    return (A * V * days * (days + 1)) / 2;
}

function displaySummary(data, totalDays) {
    const lastDay = data[data.length - 1];

    // Get input values for cumulative calculations
    const A_ig = parseFloat(document.getElementById('igAccounts').value) || 0;
    const V_ig = parseFloat(document.getElementById('igVideos').value) || 0;
    const A_x = parseFloat(document.getElementById('xAccounts').value) || 0;
    const V_x = parseFloat(document.getElementById('xVideos').value) || 0;

    // Calculate cumulative totals using the formula
    const cumulativeIG = calculateCumulativeVideos(A_ig, V_ig, totalDays);
    const cumulativeX = calculateCumulativeVideos(A_x, V_x, totalDays);
    const grandTotal = cumulativeIG + cumulativeX;

    const summaryHTML = `
        <div class="summary-card">
            <h3>Projection Period</h3>
            <div class="value">${totalDays} Days</div>
        </div>
        <div class="summary-card">
            <h3>Total Instagram Videos</h3>
            <div class="value">${formatNumber(cumulativeIG)}</div>
        </div>
        <div class="summary-card">
            <h3>Total X Videos</h3>
            <div class="value">${formatNumber(cumulativeX)}</div>
        </div>
        <div class="summary-card">
            <h3>Grand Total Videos</h3>
            <div class="value">${formatNumber(grandTotal)}</div>
        </div>
    `;

    document.getElementById('summaryContent').innerHTML = summaryHTML;
}

function displayTable(data) {
    const tableBody = document.getElementById('tableBody');
    let tableHTML = '';

    // Display max 100 rows for performance
    const rowsToDisplay = Math.min(data.length, 100);

    for (let i = 0; i < rowsToDisplay; i++) {
        const row = data[i];
        tableHTML += `
            <tr>
                <td>${row.day}</td>
                <td>${formatNumber(row.dailyIGVideos)}</td>
                <td>${formatNumber(row.dailyXVideos)}</td>
                <td>${formatNumber(row.totalDailyVideos)}</td>
                <td>${formatNumber(row.cumulativeTotal)}</td>
            </tr>
        `;
    }

    if (data.length > 100) {
        tableHTML += `
            <tr>
                <td colspan="5" style="text-align: center; font-style: italic; color: #6c757d;">
                    Showing first 100 days. Full data available in chart.
                </td>
            </tr>
        `;
    }

    tableBody.innerHTML = tableHTML;
}

function displayChart(data) {
    const ctx = document.getElementById('growthChart').getContext('2d');

    // Prepare data for chart
    const labels = data.map(d => `Day ${d.day}`);
    const dailyData = data.map(d => d.totalDailyVideos);
    const cumulativeData = data.map(d => d.cumulativeTotal);
    const igData = data.map(d => d.dailyIGVideos);
    const xData = data.map(d => d.dailyXVideos);

    // Destroy existing chart if it exists
    if (growthChart) {
        growthChart.destroy();
    }

    // Create new chart
    growthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total Daily Videos',
                    data: dailyData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Daily Instagram Videos',
                    data: igData,
                    borderColor: '#E4405F',
                    backgroundColor: 'rgba(228, 64, 95, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Daily X Videos',
                    data: xData,
                    borderColor: '#1DA1F2',
                    backgroundColor: 'rgba(29, 161, 242, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Cumulative Total',
                    data: cumulativeData,
                    borderColor: '#764ba2',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Video Posting Growth Over Time',
                    font: {
                        size: 16,
                        weight: 'bold'
                    },
                    color: '#495057'
                },
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += formatNumber(context.parsed.y);
                            return label;
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Day',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Daily Videos',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                },
                y1: {
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Cumulative Videos',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        drawOnChartArea: false
                    },
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// Helper function to format numbers with commas
function formatNumber(num) {
    return Math.round(num).toLocaleString('en-US');
}

// Setup input listeners and initialize
function setupInputListeners() {
    // Get all input elements
    const inputs = [
        'igAccounts',
        'igVideos',
        'xAccounts',
        'xVideos',
        'totalDays'
    ];

    // Add event listeners to each input
    inputs.forEach(inputId => {
        const element = document.getElementById(inputId);
        if (element) {
            // Listen for both 'input' (as user types) and 'change' (when field loses focus)
            element.addEventListener('input', debouncedCalculate);
            element.addEventListener('change', debouncedCalculate);
        }
    });
}

// Initialize when DOM is ready
window.addEventListener('DOMContentLoaded', function() {
    // Setup input listeners
    setupInputListeners();

    // Calculate with default values on page load
    calculateProjection();
});