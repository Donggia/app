/**
 * Utility to manage data within Google Sheets.
 */
function createInitialSheets () {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var definitions = getSheetDefinitions();
  definitions.forEach(function (definition) {
    var sheet = ss.getSheetByName(definition.name);
    if (!sheet) {
      sheet = ss.insertSheet(definition.name);
      sheet.appendRow(definition.headers);
      definition.sampleRows.forEach(function (row) {
        sheet.appendRow(row);
      });
    }
  });
  return 'Đã kiểm tra/khởi tạo đầy đủ ' + definitions.length + ' sheet.';
}

function getSheetDefinitions () {
  return [
    {
      name: 'Customers',
      headers: ['CustomerID', 'Name', 'Company', 'Email', 'Phone', 'Segment', 'Status', 'CreatedAt', 'Owner'],
      sampleRows: [
        ['CUST-001', 'Nguyen Van A', 'Công ty Ánh Dương', 'a.nguyen@example.com', '+84 912 111 222', 'Enterprise', 'Active', Utils.toIsoDate(new Date()), 'Phuong'],
        ['CUST-002', 'Tran Thi B', 'CTCP Sao Bắc', 'b.tran@example.com', '+84 913 333 444', 'SMB', 'Prospect', Utils.toIsoDate(new Date()), 'Long']
      ]
    },
    {
      name: 'Projects',
      headers: ['ProjectID', 'CustomerID', 'Name', 'Description', 'StartDate', 'EndDate', 'Budget', 'Status', 'ProjectManager'],
      sampleRows: [
        ['PRJ-2024-01', 'CUST-001', 'Triển khai ERP', 'Tích hợp ERP và CRM', Utils.toIsoDate(new Date()), '', 1500000000, 'Planning', 'Phuong'],
        ['PRJ-2024-02', 'CUST-002', 'Tự động hóa quy trình', 'Xây dựng workflow duyệt chi', Utils.toIsoDate(new Date()), '', 500000000, 'Discovery', 'Long']
      ]
    },
    {
      name: 'Deliverables',
      headers: ['DeliverableID', 'ProjectID', 'Name', 'Type', 'Owner', 'DueDate', 'Status', 'AcceptanceCriteria', 'Notes'],
      sampleRows: [
        ['DL-01', 'PRJ-2024-01', 'Tài liệu SOW', 'Document', 'Phuong', Utils.toIsoDate(new Date()), 'Draft', 'Phê duyệt bởi khách hàng', 'Gửi phiên bản 1'],
        ['DL-02', 'PRJ-2024-01', 'Môi trường UAT', 'Environment', 'Long', Utils.toIsoDate(new Date()), 'Pending', 'UAT ổn định 2 tuần', '']
      ]
    },
    {
      name: 'PaymentRequests',
      headers: ['RequestID', 'ProjectID', 'Amount', 'Currency', 'DueDate', 'Status', 'InvoiceNumber', 'SubmittedBy', 'ApprovedBy'],
      sampleRows: [
        ['PAY-001', 'PRJ-2024-01', 300000000, 'VND', Utils.toIsoDate(new Date()), 'Pending', 'INV-2024-001', 'Phuong', ''],
        ['PAY-002', 'PRJ-2024-02', 150000000, 'VND', Utils.toIsoDate(new Date()), 'Draft', 'INV-2024-002', 'Long', '']
      ]
    },
    {
      name: 'Logs',
      headers: ['LogID', 'EntityType', 'EntityID', 'Action', 'User', 'Timestamp', 'Details'],
      sampleRows: [
        ['LOG-001', 'Customer', 'CUST-001', 'Created', 'Phuong', Utils.toIsoDate(new Date()), 'Tạo khách hàng mới'],
        ['LOG-002', 'Project', 'PRJ-2024-01', 'Updated', 'Long', Utils.toIsoDate(new Date()), 'Cập nhật mô tả dự án']
      ]
    }
  ];
}

function getSheetData (sheetName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  var values = sheet.getDataRange().getValues();
  var headers = values.shift();
  return values.map(function (row) {
    var record = {};
    headers.forEach(function (header, idx) {
      record[header] = row[idx];
    });
    return record;
  });
}

function appendToSheet (sheetName, payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) throw new Error('Sheet không tồn tại: ' + sheetName);
  var headers = sheet.getDataRange().getValues()[0];
  var row = headers.map(function (header) {
    return payload[header] || '';
  });
  sheet.appendRow(row);
  return payload;
}
