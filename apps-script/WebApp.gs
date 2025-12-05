/**
 * Backend endpoints consumed by the HTML frontend via google.script.run.
 */
function getDashboardData () {
  return {
    customers: getSheetData('Customers'),
    projects: getSheetData('Projects'),
    deliverables: getSheetData('Deliverables'),
    paymentRequests: getSheetData('PaymentRequests')
  };
}

function createPaymentRequest (payload) {
  payload.RequestID = payload.RequestID || 'PAY-' + new Date().getTime();
  payload.Status = payload.Status || 'Draft';
  payload.DueDate = Utils.toIsoDate(payload.DueDate || new Date());
  appendToSheet('PaymentRequests', payload);
  logAudit('PaymentRequest', payload.RequestID, 'Created', payload.SubmittedBy || Session.getActiveUser().getEmail());
  return payload;
}

function logAudit (entityType, entityId, action, user) {
  appendToSheet('Logs', {
    LogID: 'LOG-' + new Date().getTime(),
    EntityType: entityType,
    EntityID: entityId,
    Action: action,
    User: user,
    Timestamp: Utils.toIsoDate(new Date()),
    Details: ''
  });
}

function generateDocumentFromTemplate (templateName, context) {
  return DocsService.generateDocument(templateName, Utils.ensureObject(context));
}

function generateAiSuggestions (input) {
  return AIService.generateScopeOfWork(Utils.ensureObject(input));
}
