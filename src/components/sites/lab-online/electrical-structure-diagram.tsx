import { ArrowDown } from "lucide-react";

function Box({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "accent";
}) {
  return (
    <div
      className={`rounded-xl border-2 border-[#151515] px-4 py-2.5 text-center text-xs font-bold shadow-[2px_2px_0px_#151515] sm:text-sm ${
        tone === "accent" ? "bg-[#f4d77c]" : "bg-white"
      }`}
    >
      {children}
    </div>
  );
}

export function ElectricalStructureDiagram() {
  return (
    <div className="flex min-w-[560px] flex-col items-center gap-2">
      <Box tone="accent">Lưới điện hạ áp 380/220 V</Box>
      <ArrowDown className="size-5 text-[#151515]/50" />
      <Box>Thiết bị đóng – cắt và đo lường điện</Box>
      <ArrowDown className="size-5 text-[#151515]/50" />
      <Box>Tủ điện tổng</Box>
      <ArrowDown className="size-5 text-[#151515]/50" />

      <div className="flex w-full justify-center gap-4">
        {["Tủ điện nhánh 1", "Tủ điện nhánh 2", "Tủ điện nhánh 3"].map((label) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-2">
            <Box>{label}</Box>
            <ArrowDown className="size-4 text-[#151515]/50" />
            <Box>Công tắc &amp; thiết bị lấy điện</Box>
            <ArrowDown className="size-4 text-[#151515]/50" />
            <Box tone="accent">Tải tiêu thụ</Box>
          </div>
        ))}
      </div>
    </div>
  );
}
