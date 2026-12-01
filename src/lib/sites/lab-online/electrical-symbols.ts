export interface ElectricalSymbol {
  name: string;
  icon: string;
}

/**
 * Transcribed from Bảng 8.1 (SGK Công nghệ 8 — Kết nối tri thức với cuộc sống):
 * quy ước kí hiệu thông dụng trong sơ đồ hệ thống điện gia đình theo
 * TCVN 1615-75 và TCVN 1623-75. Icon dùng để minh hoạ trực quan, không thay
 * thế kí hiệu kĩ thuật chính thức trong tiêu chuẩn.
 */
export const electricalSymbols: ElectricalSymbol[] = [
  { name: "Công tơ điện", icon: "gauge" },
  { name: "Dây dẫn", icon: "minus" },
  { name: "Dây pha (A)", icon: "minus" },
  { name: "Dây trung tính (O)", icon: "minus" },
  { name: "Hai dây dẫn chéo nhau", icon: "x" },
  { name: "Hai dây dẫn nối nhau", icon: "dot" },
  { name: "Chuông điện", icon: "bell" },
  { name: "Quạt trần", icon: "fan" },
  { name: "Aptomat (MCB)", icon: "toggle-left" },
  { name: "Công tắc ba cực", icon: "toggle-right" },
  { name: "Cầu dao hai cực, ba cực", icon: "zap" },
  { name: "Công tắc hai cực", icon: "toggle-left" },
  { name: "Cầu chì", icon: "shield" },
  { name: "Ổ cắm điện", icon: "plug" },
  { name: "Đèn sợi đốt", icon: "lightbulb" },
  { name: "Đèn huỳnh quang", icon: "lightbulb" },
  { name: "Ổ cắm, phích cắm điện", icon: "plug-zap" },
  { name: "Điều hoà", icon: "snowflake" },
];
