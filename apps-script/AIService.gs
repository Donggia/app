/**
 * AI helper that can be backed by Vertex AI or external API via URL Fetch.
 */
var AIService = (function () {
  function generateScopeOfWork (input) {
    var name = input.ProjectName || 'Dự án mới';
    var goals = input.Goals || 'Tăng hiệu quả vận hành và tự động hóa quy trình';
    return 'Phạm vi công việc cho ' + name + ': ' + goals + '. Bao gồm khảo sát nghiệp vụ, thiết kế giải pháp, cấu hình hệ thống, đào tạo và chuyển giao.';
  }

  function generateAcceptanceCriteria (input) {
    var deliverable = input.Deliverable || 'Tính năng chính';
    return 'Tiêu chí nghiệm thu cho ' + deliverable + ': hoàn thành theo thiết kế, không lỗi blocker, được khách hàng ký xác nhận và có hướng dẫn sử dụng.';
  }

  function generateRiskList (input) {
    var project = input.ProjectName || 'dự án';
    return [
      'Rủi ro thay đổi phạm vi ' + project + ' không được kiểm soát.',
      'Rủi ro chậm tiến độ do phụ thuộc phê duyệt.',
      'Rủi ro thiếu tài nguyên chuyên gia trong giai đoạn triển khai.'
    ];
  }

  return {
    generateScopeOfWork: generateScopeOfWork,
    generateAcceptanceCriteria: generateAcceptanceCriteria,
    generateRiskList: generateRiskList
  };
})();
