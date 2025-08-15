// Data Simulation
const cohorts = ['Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025'];
const retentionData = {
    'Jan 2025': [100, 48, 35, 27, 24],
    'Feb 2025': [100, 52, 38, 29, 26],
    'Mar 2025': [100, 50, 36, 28, 25],
    'Apr 2025': [100, 55, 40, 31, 28],
    'May 2025': [100, 58, 42, 33, 30]
};

const churnByDeviceData = {
    labels: ['iOS', 'Android', 'Web'],
    values: [25, 28, 15] // Simulated D30 Churn Rate
};

const churnByChannelData = {
    labels: ['Social Media', 'Paid Search', 'Organic', 'Referral'],
    values: [32, 28, 18, 12] // Simulated D30 Churn Rate
};

const retentionLeversData = {
    labels: ['Invited a friend', 'Completed a profile', 'Connected social account', 'Used feature X'],
    values: [2.8, 2.1, 1.5, 1.2] // Simulated retention multiplier
};

const predictiveChurnData = [
    { id: 'user_a8b2c4', prob: 0.95, last_activity: '2 days ago' },
    { id: 'user_e9d1f5', prob: 0.88, last_activity: '1 day ago' },
    { id: 'user_g3h7j9', prob: 0.82, last_activity: '3 days ago' },
    { id: 'user_k1l5m6', prob: 0.75, last_activity: '5 days ago' },
    { id: 'user_n2o4p8', prob: 0.69, last_activity: '7 days ago' },
    { id: 'user_q6r8s0', prob: 0.62, last_activity: '10 days ago' },
    { id: 'user_t1u3v5', prob: 0.58, last_activity: '4 days ago' },
    { id: 'user_w2x4y6', prob: 0.51, last_activity: '6 days ago' }
];

// Chart.js Configuration
const chartColors = {
    primary: '#60a5fa', // blue-400
    secondary: '#a78bfa', // violet-400
    tertiary: '#f87171', // red-400
    quaternary: '#4ade80' // green-400
};

// 1. Cohort Retention Chart
const ctxRetention = document.getElementById('retentionChart').getContext('2d');
new Chart(ctxRetention, {
    type: 'line',
    data: {
        labels: ['D0', 'D7', 'D30', 'D90', 'D180'],
        datasets: cohorts.map((cohort, index) => ({
            label: cohort,
            data: retentionData[cohort],
            borderColor: `hsl(${index * 60}, 70%, 60%)`, // Dynamic colors
            backgroundColor: `hsl(${index * 60}, 70%, 60%, 0.2)`,
            tension: 0.4
        }))
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                title: { display: true, text: 'Days Since Signup' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            y: {
                title: { display: true, text: 'Retention %' },
                min: 0,
                max: 100,
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            }
        },
        plugins: {
            legend: { labels: { color: '#e5e7eb' } },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) { label += ': '; }
                        if (context.parsed.y !== null) { label += context.parsed.y + '%'; }
                        return label;
                    }
                }
            }
        }
    }
});

// 2. Churn by Device Chart
const ctxDevice = document.getElementById('deviceChart').getContext('2d');
new Chart(ctxDevice, {
    type: 'bar',
    data: {
        labels: churnByDeviceData.labels,
        datasets: [{
            label: 'D30 Churn Rate',
            data: churnByDeviceData.values,
            backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.tertiary],
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {
                title: { display: true, text: 'Device Type' },
                grid: { display: false }
            },
            y: {
                title: { display: true, text: 'Churn %' },
                min: 0,
                max: 40,
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            }
        },
        plugins: {
            legend: { display: false }
        }
    }
});

// 3. Churn by Channel Chart
const ctxChannel = document.getElementById('channelChart').getContext('2d');
new Chart(ctxChannel, {
    type: 'doughnut',
    data: {
        labels: churnByChannelData.labels,
        datasets: [{
            label: 'D30 Churn Rate',
            data: churnByChannelData.values,
            backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.tertiary, chartColors.quaternary],
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'right',
                labels: { color: '#e5e7eb' }
            }
        }
    }
});


// 4. Retention Levers Chart
const ctxLevers = document.getElementById('leversChart').getContext('2d');
new Chart(ctxLevers, {
    type: 'bar',
    data: {
        labels: retentionLeversData.labels,
        datasets: [{
            label: 'Retention Multiplier (vs. baseline)',
            data: retentionLeversData.values,
            backgroundColor: chartColors.quaternary,
            borderRadius: 8
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        scales: {
            x: {
                title: { display: true, text: 'Retention Multiplier' },
                min: 1,
                max: 3,
                grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            y: {
                grid: { display: false }
            }
        },
        plugins: {
            legend: { display: false }
        }
    }
});


// 5. Predictive Churn Table
const tableBody = document.getElementById('churnUsersTable');
predictiveChurnData.forEach(user => {
    const row = document.createElement('tr');
    row.className = 'bg-gray-900 border-b border-gray-700 hover:bg-gray-800';
    row.innerHTML = `
        <td class="px-6 py-4 font-medium text-gray-200 whitespace-nowrap">${user.id}</td>
        <td class="px-6 py-4">${(user.prob * 100).toFixed(1)}%</td>
        <td class="px-6 py-4">${user.last_activity}</td>
    `;
    tableBody.appendChild(row);
});