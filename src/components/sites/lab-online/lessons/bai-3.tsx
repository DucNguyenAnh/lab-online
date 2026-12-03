import { Callout } from "@/components/sites/lab-online/callout";
import { ThreePhaseCalculator } from "@/components/sites/lab-online/games/three-phase-calculator";
import { YoutubeEmbed } from "@/components/sites/lab-online/youtube-embed";
import { assetPath } from "@/lib/sites/lab-online/asset-path";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 text-xl font-extrabold tracking-tight text-[#211d35] sm:text-2xl">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-7 text-base font-extrabold text-[#211d35] sm:text-lg">{children}</h3>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-[15px] leading-relaxed text-[#211d35]">{children}</p>;
}

function Bullet({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-2 text-[15px] leading-relaxed text-[#211d35]">
      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#211d35]" />
      <span>
        {label && <strong>{label}: </strong>}
        {children}
      </span>
    </li>
  );
}

export function Bai3Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>Trình bày được khái niệm và nguyên lí tạo ra dòng điện xoay chiều ba pha.</Bullet>
          <Bullet>Mô tả được cách nối nguồn, tải ba pha.</Bullet>
          <Bullet>Xác định được các thông số hiệu dụng của mạch điện ba pha đối xứng.</Bullet>
        </ul>
      </Callout>

      <figure className="mt-6 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-3-dong-co-3-pha.jpg")}
          alt="Động cơ điện xoay chiều ba pha"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          Các động cơ điện xoay chiều ba pha trong thực tế — ứng dụng phổ biến nhất của mạch điện
          ba pha. Nguồn: Wikimedia Commons (Zureks, CC BY-SA 3.0).
        </figcaption>
      </figure>

      <YoutubeEmbed
        videoId="3lgZgpdz32o"
        title="Mạch điện ba pha — cách nối hình sao, hình tam giác"
        caption="Mạch điện ba pha — cách nối hình sao, hình tam giác và các thông số dây/pha (kênh En Dong)."
      />

      <SectionHeading>I — Dòng điện xoay chiều ba pha</SectionHeading>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Theo em, sự khác biệt chính giữa máy phát điện một pha và máy phát điện ba pha là gì?
        </Callout>
      </div>

      <SubHeading>1. Dòng điện xoay chiều một pha</SubHeading>
      <P>
        Dòng điện xoay chiều một pha là dòng điện biến thiên tuần hoàn theo dạng hình sin, có biểu
        thức: <strong>i = Im·sin(ωt + φ)</strong>.
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Im">giá trị dòng điện cực đại (biên độ), đơn vị ampe (A).</Bullet>
        <Bullet label="ω">tốc độ góc của dòng điện, đơn vị rad/s.</Bullet>
        <Bullet label="φ">góc pha ban đầu, đơn vị rad.</Bullet>
        <Bullet label="I = Im / √2">giá trị dòng điện hiệu dụng, đơn vị ampe (A).</Bullet>
        <Bullet label="T = 2π / ω">chu kì của dòng điện, đơn vị giây (s).</Bullet>
        <Bullet label="f = 1 / T">tần số của dòng điện, đơn vị héc (Hz).</Bullet>
      </ul>
      <P>
        Tổng trở của tải điện kí hiệu là Z, đặc trưng bởi độ lớn Z và góc pha φ, với:{" "}
        <strong>Z = √(R² + X²)</strong> và <strong>tanφ = X / R</strong>, trong đó R là điện trở
        của tải điện (Ω), X là điện kháng của tải điện (Ω):
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="X = XL − XC">điện kháng tổng của tải.</Bullet>
        <Bullet label="XL = ωL = 2πfL">cảm kháng (Ω).</Bullet>
        <Bullet label="XC = 1 / (ωC) = 1 / (2πfC)">dung kháng (Ω).</Bullet>
      </ul>

      <SubHeading>2. Dòng điện xoay chiều ba pha</SubHeading>
      <P>
        <strong>a) Khái niệm</strong> — Dòng điện xoay chiều ba pha được tạo ra trong mạch điện ba
        pha. Mạch ba pha gồm nguồn điện ba pha, đường dây truyền tải ba pha và tải điện ba pha.
        Dòng điện xoay chiều ba pha được sử dụng rộng rãi trong sản xuất và đời sống.
      </P>
      <P>
        <strong>b) Nguyên lí tạo ra dòng điện xoay chiều ba pha</strong> — Để tạo ra dòng điện xoay
        chiều ba pha, người ta sử dụng nguồn điện xoay chiều ba pha được tạo ra từ máy phát điện ba
        pha, gồm:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Phần tĩnh (stator)">
          là lõi thép có rãnh, đặt 3 cuộn dây AX, BY, CZ có cùng số vòng và kích thước dây, lệch
          nhau góc 120°. Mỗi cuộn dây được gọi là một pha, tương ứng với pha A, B, C của máy phát
          điện.
        </Bullet>
        <Bullet label="Phần quay (rotor)">
          là một nam châm điện. Khi nam châm quay với tốc độ góc ω không đổi, trong cuộn dây mỗi
          pha xuất hiện sức điện động xoay chiều một pha. Do các cuộn dây có cùng thông số và đặt
          lệch nhau một góc 120°, sức điện động trên các pha A, B, C (eA, eB, eC) bằng nhau về biên
          độ và tần số nhưng lệch pha nhau một góc 2π/3 rad.
        </Bullet>
      </ul>

      <SectionHeading>II — Cách nối nguồn và tải ba pha</SectionHeading>
      <P>
        Tải (thiết bị tiêu thụ điện năng) trên mỗi pha A, B, C của nguồn điện ba pha có tổng trở kí
        hiệu là ZA, ZB, ZC. Thông thường có hai cách nối nguồn và tải ba pha:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Nối hình sao (Y)">
          Ba điểm cuối X, Y, Z của các pha được nối với nhau tạo thành điểm trung tính O.
        </Bullet>
        <Bullet label="Nối hình tam giác (Δ)">
          Điểm đầu của pha này được nối với điểm cuối của pha kia tạo thành hình tam giác.
        </Bullet>
      </ul>

      <SubHeading>1. Cách nối nguồn điện ba pha</SubHeading>
      <P>
        Nguồn điện ba pha được nối theo hình sao hoặc hình tam giác, hình thành nguồn điện ba pha
        ba dây (nối sao không có dây trung tính, hoặc nối tam giác) hoặc nguồn điện ba pha bốn dây
        (nối sao có dây trung tính).
      </P>

      <SubHeading>2. Cách nối tải ba pha</SubHeading>
      <P>Tải ba pha cũng được nối theo hình sao hoặc hình tam giác, tương tự như cách nối nguồn.</P>

      <SectionHeading>III — Mạch điện ba pha</SectionHeading>
      <P>
        Nguồn và tải ba pha được kết nối với nhau thông qua các đường dây ba pha tạo thành mạch
        điện ba pha, dẫn điện năng từ nguồn tới tải. Tuỳ theo cách nối, mạch điện ba pha có thể là
        mạch ba pha ba dây hoặc ba pha bốn dây.
      </P>

      <SubHeading>1. Sơ đồ mạch điện ba pha</SubHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Dòng điện dây (Id)">dòng điện chạy trong dây pha.</Bullet>
        <Bullet label="Dòng điện pha (Ip)">dòng điện chạy trong mỗi pha.</Bullet>
        <Bullet label="Điện áp dây (Ud)">điện áp giữa hai dây pha.</Bullet>
        <Bullet label="Điện áp pha (Up)">
          điện áp giữa điểm đầu và điểm cuối mỗi pha, hoặc giữa dây pha và dây trung tính.
        </Bullet>
      </ul>

      <SubHeading>2. Mạch điện ba pha đối xứng</SubHeading>
      <P>Mạch điện ba pha được gọi là đối xứng nếu có nguồn đối xứng và tải đối xứng:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Nguồn đối xứng">
          là nguồn có biên độ và tần số bằng nhau, pha lệch nhau 2π/3 rad.
        </Bullet>
        <Bullet label="Tải đối xứng">là tải có ZA = ZB = ZC = Z.</Bullet>
      </ul>
      <P>Trong mạch điện ba pha đối xứng, các thông số hiệu dụng của dây và pha được xác định:</P>
      <ul className="mt-2 space-y-2.5">
        <Bullet label="Tải nối hình sao (Y)">Id = Ip và Ud = √3 · Up.</Bullet>
        <Bullet label="Tải nối hình tam giác (Δ)">Id = √3 · Ip và Ud = Up.</Bullet>
      </ul>

      <div className="mt-6">
        <ThreePhaseCalculator />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-[#211d35] bg-white p-5 shadow-[3px_3px_0px_#211d35]">
        <p className="text-xs font-bold text-[#5b5568]">Ví dụ</p>
        <P>
          Một tải ba pha gồm 3 điện trở R = 50 Ω nối hình tam giác, nối vào nguồn điện ba pha có
          Ud = 380 V. Tính dòng điện pha và dòng điện dây.
        </P>
        <P>
          <strong>Giải:</strong> Vì tải nối hình tam giác nên Up = Ud = 380 V.
        </P>
        <ul className="mt-2 space-y-2.5">
          <Bullet label="Dòng điện pha của tải">Ip = Up / R = 380 / 50 = 7,6 A.</Bullet>
          <Bullet label="Dòng điện dây">Id = √3 · Ip = √3 · 7,6 ≈ 13,16 A.</Bullet>
        </ul>
      </div>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Viết biểu thức sức điện động tức thời eA, eB, eC trên các pha của máy phát điện ba pha
          đối xứng.
        </Bullet>
        <Bullet>
          Cho mạch điện ba pha tải đối xứng nối theo hình sao, trong đó điện áp pha Up = 220 V và
          tải ba pha gồm 3 điện trở R = 50 Ω. Tính dòng điện pha, dòng điện dây và điện áp dây của
          mạch.
        </Bullet>
        <Bullet>
          Cho nguồn điện xoay chiều ba pha, bốn dây có điện áp dây/pha là 380/220 V, 6 bóng đèn
          loại 60 W – 220 V và một máy bơm nước ba pha 2,2 kW – 380 V. Xác định cách nối các thiết
          bị với nguồn điện để chúng hoạt động bình thường trong mạch ba pha đối xứng, và tính các
          thông số dây và pha của mạch điện.
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Mạng điện gia đình em dùng nguồn một pha hay ba pha? Trường hợp nào cần dùng nguồn ba
          pha?
        </Callout>
      </div>
    </article>
  );
}
