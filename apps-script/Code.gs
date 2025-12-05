/**
 * Entry point for add-on menu and web app endpoints.
 */
function onOpen () {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('Enterprise Suite')
    .addItem('Mở Dashboard', 'openSidebar')
    .addItem('Khởi tạo Sheets mẫu', 'createInitialSheets')
    .addToUi();
}

function openSidebar () {
  var html = HtmlService.createHtmlOutputFromFile('sidebar.html')
    .setTitle('Enterprise Workspace')
    .setWidth(360);
  SpreadsheetApp.getUi().showSidebar(html);
}

function doGet () {
  return HtmlService.createHtmlOutputFromFile('index.html')
    .setTitle('Enterprise Workspace WebApp');
}
