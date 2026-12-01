export interface TierBlock {
  label: string;
  items: string[];
  tone?: "default" | "highlight" | "stat";
}

export interface TierBox {
  icon: string;
  title: string;
  subtitle: string;
  iconBg: string;
  blocks: TierBlock[];
}

export interface Tier {
  title: string;
  headerBg: string;
  boxes: TierBox[];
}

/** Cấu trúc chương trình thực hành của Lab Online, theo các mạch nội dung môn Công nghệ. */
export const tiers: Tier[] = [
  {
    title: "ĐIỆN – ĐIỆN TỬ",
    headerBg: "bg-[#e0e7ff]",
    boxes: [
      {
        icon: "bolt",
        title: "Bài 8: Hệ thống điện trong gia đình",
        subtitle: "Công nghệ - Điện tử 12 • Đã có bài thực hành",
        iconBg: "bg-[#4f46e5]",
        blocks: [
          {
            label: "Mục tiêu bài học",
            tone: "highlight",
            items: [
              "Vẽ và mô tả cấu trúc chung của hệ thống điện trong gia đình",
              "Vẽ sơ đồ nguyên lí và sơ đồ lắp đặt của hệ thống điện",
            ],
          },
          {
            label: "Trạng thái",
            tone: "stat",
            items: ["2/2 bài thực hành sẵn sàng", "Có sơ đồ minh hoạ tương tác"],
          },
        ],
      },
      {
        icon: "palette",
        title: "Định luật Ohm & Vạch màu điện trở",
        subtitle: "Công nghệ - Điện tử 12 • Đã có bài thực hành",
        iconBg: "bg-[#f472b6]",
        blocks: [
          {
            label: "Mục tiêu bài học",
            tone: "highlight",
            items: [
              "Đọc đúng giá trị điện trở qua 4 vạch màu",
              "Khảo sát định luật Ohm U = I·R bằng đồ thị trực quan",
            ],
          },
          {
            label: "Trạng thái",
            tone: "stat",
            items: ["Có đồ thị U–I & thử thách tính nhanh"],
          },
        ],
      },
    ],
  },
  {
    title: "CƠ KHÍ",
    headerBg: "bg-[#f3e8ff]",
    boxes: [
      {
        icon: "tool",
        title: "Truyền và biến đổi chuyển động",
        subtitle: "Đang biên soạn",
        iconBg: "bg-[#a855f7]",
        blocks: [
          { label: "Lộ trình", items: ["Dự kiến bổ sung trong học kì tới"] },
        ],
      },
    ],
  },
  {
    title: "NÔNG NGHIỆP & MÔI TRƯỜNG",
    headerBg: "bg-[#ffedd5]",
    boxes: [
      {
        icon: "leaf",
        title: "Kĩ thuật trồng trọt",
        subtitle: "Đang biên soạn",
        iconBg: "bg-[#f97316]",
        blocks: [
          { label: "Lộ trình", items: ["Dự kiến bổ sung trong học kì tới"] },
        ],
      },
    ],
  },
  {
    title: "CÔNG NGHỆ THÔNG TIN",
    headerBg: "bg-[#fce7f3]",
    boxes: [
      {
        icon: "cpu",
        title: "Điện tử số & Cổng logic",
        subtitle: "Công nghệ - Điện tử 12 • Đã có bài thực hành",
        iconBg: "bg-[#ec4899]",
        blocks: [
          {
            label: "Mục tiêu bài học",
            tone: "highlight",
            items: [
              "Lập bảng chân trị của cổng AND, OR, NOT, NAND, NOR, XOR",
              "Ghép nhiều cổng logic thành một mạch điện tử số hoàn chỉnh",
            ],
          },
          {
            label: "Trạng thái",
            tone: "stat",
            items: ["Có bảng mạch tự do để thiết kế & thử thách kiểm tra"],
          },
        ],
      },
      {
        icon: "cpu",
        title: "Lập trình Arduino",
        subtitle: "Công nghệ - Tin học 12 • Đã có bài thực hành",
        iconBg: "bg-[#2563eb]",
        blocks: [
          {
            label: "Mục tiêu bài học",
            tone: "highlight",
            items: [
              "Viết chương trình Arduino với setup(), loop() và các hàm vào/ra số",
              "Lập trình điều khiển đèn giao thông và cảm biến chuyển động PIR",
            ],
          },
          {
            label: "Trạng thái",
            tone: "stat",
            items: ["Có trình mô phỏng chạy mã thật ngay trên trình duyệt"],
          },
        ],
      },
    ],
  },
];
