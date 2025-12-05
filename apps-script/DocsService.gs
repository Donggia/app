/**
 * Generate Google Docs documents from curated Vietnamese templates.
 */
var DocsService = (function () {
  var templates = {
    contract: getContractTemplate(),
    handover: getHandoverTemplate(),
    acceptance: getAcceptanceTemplate(),
    payment: getPaymentTemplate()
  };

  function generateDocument (templateName, context) {
    var tpl = templates[templateName];
    if (!tpl) throw new Error('Template không tồn tại: ' + templateName);
    var doc = DocumentApp.create(tpl.title + ' - ' + (context.ProjectName || context.CustomerName || new Date().getTime()));
    var body = doc.getBody();
    body.setMarginTop(56.7);
    body.setMarginBottom(56.7);
    body.setMarginLeft(71.1);
    body.setMarginRight(56.7);
    tpl.sections.forEach(function (section) {
      var text = replaceTokens(section, context);
      body.appendParagraph(text).setFontFamily('Times New Roman').setFontSize(12).setLineSpacing(1.3);
    });
    return {
      url: doc.getUrl(),
      id: doc.getId(),
      title: doc.getName()
    };
  }

  function replaceTokens (text, context) {
    return text.replace(/{{(.*?)}}/g, function (_, key) {
      return context[key.trim()] || '';
    });
  }

  function getContractTemplate () {
    return {
      title: 'HỢP ĐỒNG DỊCH VỤ',
      sections: [
        'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập – Tự do – Hạnh phúc\n------------------------------',
        'HỢP ĐỒNG DỊCH VỤ',
        'Số: {{ContractNo}} /HĐDV - {{Year}}',
        'Căn cứ Bộ luật Dân sự; Căn cứ nhu cầu và khả năng của các Bên, hôm nay ngày {{SignDate}} chúng tôi gồm:',
        'Bên A (Khách hàng): {{CustomerName}} – Đại diện: {{CustomerRep}} – Chức vụ: {{CustomerRole}} – Địa chỉ: {{CustomerAddress}}',
        'Bên B (Nhà cung cấp): {{VendorName}} – Đại diện: {{VendorRep}} – Chức vụ: {{VendorRole}} – Địa chỉ: {{VendorAddress}}',
        'Điều 1. Phạm vi công việc: {{ScopeOfWork}}',
        'Điều 2. Tiến độ thực hiện: {{Timeline}}',
        'Điều 3. Nghĩa vụ thanh toán: Giá trị hợp đồng {{ContractValue}} ({{Currency}}); điều khoản thanh toán {{PaymentTerms}}',
        'Điều 4. Quyền và nghĩa vụ các bên: {{Responsibilities}}',
        'Điều 5. Bảo mật và tuân thủ pháp luật: {{Compliance}}',
        'Điều 6. Điều khoản chung: Hiệu lực từ {{EffectiveDate}} đến {{ExpiryDate}}, số bản: 02, mỗi bên giữ 01 bản.'
      ]
    };
  }

  function getHandoverTemplate () {
    return {
      title: 'BIÊN BẢN BÀN GIAO',
      sections: [
        'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập – Tự do – Hạnh phúc\n------------------------------',
        'BIÊN BẢN BÀN GIAO',
        'Số: {{DocumentNo}} /BBBG - {{Year}}',
        'Hôm nay, ngày {{SignDate}} tại {{Location}}, chúng tôi gồm:',
        'Bên giao: {{VendorName}} – Đại diện: {{VendorRep}} – Chức vụ: {{VendorRole}}',
        'Bên nhận: {{CustomerName}} – Đại diện: {{CustomerRep}} – Chức vụ: {{CustomerRole}}',
        'Nội dung bàn giao: {{HandoverItems}}',
        'Tình trạng: {{Condition}}',
        'Cam kết: Hai bên xác nhận đã kiểm tra và thống nhất, ký tên dưới đây.',
        'ĐẠI DIỆN BÊN GIAO\n(Ký, ghi rõ họ tên)',
        'ĐẠI DIỆN BÊN NHẬN\n(Ký, ghi rõ họ tên)'
      ]
    };
  }

  function getAcceptanceTemplate () {
    return {
      title: 'BIÊN BẢN NGHIỆM THU',
      sections: [
        'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập – Tự do – Hạnh phúc\n------------------------------',
        'BIÊN BẢN NGHIỆM THU',
        'Số: {{DocumentNo}} /BBNT - {{Year}}',
        'Ngày {{SignDate}} tại {{Location}}, các bên gồm {{VendorName}} và {{CustomerName}} cùng nghiệm thu:',
        'Hạng mục/Deliverable: {{Deliverable}}',
        'Tiêu chí nghiệm thu: {{AcceptanceCriteria}}',
        'Kết quả đo lường: {{AcceptanceResult}}',
        'Kết luận: {{Conclusion}}',
        'Hai bên thống nhất ký xác nhận.',
        'ĐẠI DIỆN BÊN B\n(Ký, ghi rõ họ tên)',
        'ĐẠI DIỆN BÊN A\n(Ký, ghi rõ họ tên)'
      ]
    };
  }

  function getPaymentTemplate () {
    return {
      title: 'ĐỀ NGHỊ THANH TOÁN',
      sections: [
        'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM\nĐộc lập – Tự do – Hạnh phúc\n------------------------------',
        'ĐỀ NGHỊ THANH TOÁN',
        'Số: {{DocumentNo}} /ĐNTT - {{Year}}',
        'Kính gửi: {{CustomerName}}',
        'Căn cứ Hợp đồng số {{ContractNo}} ký ngày {{ContractDate}} giữa {{VendorName}} và {{CustomerName}}.',
        'Nội dung đề nghị thanh toán: {{PaymentDescription}}',
        'Giá trị đề nghị: {{Amount}} {{Currency}} (bằng chữ: {{AmountInWords}}).',
        'Thông tin chuyển khoản: {{BankAccount}}',
        'Đề nghị Quý đơn vị xem xét thanh toán trước ngày {{DueDate}}.',
        'ĐẠI DIỆN ĐƠN VỊ ĐỀ NGHỊ\n(Ký, ghi rõ họ tên)'
      ]
    };
  }

  return {
    generateDocument: generateDocument
  };
})();
