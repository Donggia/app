/* global google */
const iconList = [
  'activity', 'alert', 'archive', 'calendar', 'chart', 'check', 'clock', 'cloud', 'code', 'dollar',
  'download', 'edit', 'flag', 'folder', 'globe', 'grid', 'heart', 'home', 'link', 'lock'
];

function renderIcons () {
  const container = document.getElementById('icon-grid');
  container.innerHTML = iconList.map((name) => {
    return `<div class="icon-tile"><img src="icons/${name}.svg" width="36" height="36" alt="${name}"><div class="muted">${name}</div></div>`;
  }).join('');
}

function loadDashboard () {
  if (typeof google === 'undefined' || !google.script) {
    // Local preview with placeholder data
    const mock = {
      customers: [{ Name: 'Nguyen Van A', Company: 'Ánh Dương', Segment: 'Enterprise' }],
      projects: [{ ProjectID: 'PRJ-2024-01', Name: 'Triển khai ERP', Status: 'Planning' }],
      paymentRequests: [{ RequestID: 'PAY-001', ProjectID: 'PRJ-2024-01', Amount: 300000000, Currency: 'VND', Status: 'Pending' }]
    };
    renderTables(mock);
    return;
  }
  google.script.run.withSuccessHandler(renderTables).getDashboardData();
}

function renderTables (data) {
  const customersTable = document.getElementById('customers-table');
  const projectsTable = document.getElementById('projects-table');
  const paymentsTable = document.getElementById('payments-table');

  document.getElementById('customer-count').innerText = data.customers.length;
  document.getElementById('project-count').innerText = data.projects.length;

  customersTable.innerHTML = renderTableHtml(['Name', 'Company', 'Segment'], data.customers);
  projectsTable.innerHTML = renderTableHtml(['ProjectID', 'Name', 'Status'], data.projects);
  paymentsTable.innerHTML = renderTableHtml(['RequestID', 'ProjectID', 'Amount', 'Currency', 'Status'], data.paymentRequests);
}

function renderTableHtml (columns, rows) {
  const header = columns.map((c) => `<th>${c}</th>`).join('');
  const body = rows.map((row) => `<tr>${columns.map((c) => `<td>${row[c] || ''}</td>`).join('')}</tr>`).join('');
  return `<thead><tr>${header}</tr></thead><tbody>${body}</tbody>`;
}

function openPaymentModal () {
  document.getElementById('payment-modal').classList.add('open');
}

function closePaymentModal () {
  document.getElementById('payment-modal').classList.remove('open');
}

function submitPayment () {
  const payload = {
    ProjectID: document.getElementById('projectId').value,
    Amount: Number(document.getElementById('amount').value || 0),
    Currency: document.getElementById('currency').value,
    DueDate: document.getElementById('dueDate').value,
    SubmittedBy: document.getElementById('submittedBy').value
  };
  if (typeof google !== 'undefined' && google.script) {
    google.script.run.withSuccessHandler((record) => {
      alert('Đã tạo đề nghị ' + record.RequestID);
      closePaymentModal();
      loadDashboard();
    }).createPaymentRequest(payload);
  } else {
    alert('Local mode: ' + JSON.stringify(payload, null, 2));
    closePaymentModal();
  }
}

function generateScope () {
  const text = document.getElementById('ai-input').value;
  const input = { ProjectName: 'WebApp Suite', Goals: text };
  if (typeof google !== 'undefined' && google.script) {
    google.script.run.withSuccessHandler((res) => {
      document.getElementById('ai-output').innerText = res;
    }).generateAiSuggestions(input);
  } else {
    document.getElementById('ai-output').innerText = 'AI mock: ' + text;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderIcons();
  loadDashboard();
});
