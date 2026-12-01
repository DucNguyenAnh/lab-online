"use client";

import { useState } from "react";
import { Lightbulb, PiggyBank } from "lucide-react";

const GIA_DIEN_DONG_PER_KWH = 2500; // ước tính bình quân, chỉ để minh hoạ cách tính

function fmt(n: number, digits = 1) {
  return n.toLocaleString("vi-VN", { minimumFractionDigits: 0, maximumFractionDigits: digits });
}

function fmtMoney(n: number) {
  return Math.round(n).toLocaleString("vi-VN");
}

export function EnergyCalculator() {
  const [hoursPerDay, setHoursPerDay] = useState(5);
  const [days, setDays] = useState(30);

  const incandescentW = 60;
  const ledW = 9;

  const kwh = (watt: number) => (watt * hoursPerDay * days) / 1000;
  const cost = (watt: number) => kwh(watt) * GIA_DIEN_DONG_PER_KWH;

  const incandescentKwh = kwh(incandescentW);
  const ledKwh = kwh(ledW);
  const savedKwh = incandescentKwh - ledKwh;
  const savedCost = cost(incandescentW) - cost(ledW);

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[4px_4px_0px_#211d35] sm:p-6">
      <p className="text-xs font-bold tracking-wide text-[#4f46e5] uppercase">Minigame thực hành</p>
      <h3 className="mt-0.5 text-lg font-extrabold text-[#211d35]">
        So sánh điện năng tiêu thụ: đèn sợi đốt và đèn LED
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5b5568]">
        Hai bóng đèn chiếu sáng với độ sáng tương đương — một bóng sợi đốt 60 W và một bóng LED
        9 W. Chỉnh thời gian sử dụng để xem điện năng tiêu thụ A = P × t và tiền điện ước tính
        chênh lệch ra sao.
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>Số giờ sử dụng mỗi ngày</span>
            <span>{hoursPerDay} giờ</span>
          </div>
          <input
            type="range"
            min={1}
            max={24}
            step={1}
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#211d35]">
            <span>Số ngày sử dụng trong tháng</span>
            <span>{days} ngày</span>
          </div>
          <input
            type="range"
            min={1}
            max={31}
            step={1}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4f46e5]"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-[#211d35] bg-[#fef3c7] p-4">
          <div className="flex items-center gap-2 text-sm font-black text-[#211d35]">
            <Lightbulb className="size-4" />
            Đèn sợi đốt — {incandescentW} W
          </div>
          <p className="mt-2 text-xl font-black text-[#211d35]">{fmt(incandescentKwh, 2)} kWh/tháng</p>
          <p className="text-sm font-bold text-[#8a8396]">≈ {fmtMoney(cost(incandescentW))} đ/tháng</p>
        </div>
        <div className="rounded-xl border-2 border-[#211d35] bg-[#dcfce7] p-4">
          <div className="flex items-center gap-2 text-sm font-black text-[#211d35]">
            <Lightbulb className="size-4 text-[#16a34a]" />
            Đèn LED — {ledW} W
          </div>
          <p className="mt-2 text-xl font-black text-[#211d35]">{fmt(ledKwh, 2)} kWh/tháng</p>
          <p className="text-sm font-bold text-[#8a8396]">≈ {fmtMoney(cost(ledW))} đ/tháng</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl border-2 border-[#211d35] bg-[#eef2ff] px-4 py-3 text-sm font-bold text-[#211d35]">
        <PiggyBank className="size-4 shrink-0 text-[#4f46e5]" />
        Tiết kiệm được {fmt(savedKwh, 2)} kWh và khoảng {fmtMoney(savedCost)} đ mỗi tháng khi đổi
        sang đèn LED.
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#8a8396]">
        Công thức: điện năng tiêu thụ A (kWh) = Công suất P (kW) × Thời gian sử dụng t (giờ). Giá
        điện minh hoạ: {fmtMoney(GIA_DIEN_DONG_PER_KWH)} đ/kWh (chỉ để tính ví dụ, giá thực tế theo
        từng bậc thang của ngành điện).
      </p>
    </div>
  );
}
