import { Callout } from "@/components/sites/lab-online/callout";
import { OpAmpCalculator } from "@/components/sites/lab-online/games/op-amp-calculator";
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

export function Bai19Content() {
  return (
    <article>
      <Callout variant="muc-tieu" title="Sau khi học xong bài này, em sẽ:">
        <ul className="space-y-1.5">
          <Bullet>
            Trình bày được kí hiệu, nguyên lí làm việc và ứng dụng cơ bản của khuếch đại thuật
            toán.
          </Bullet>
        </ul>
      </Callout>

      <div className="mt-5">
        <Callout variant="kham-pha">
          Quan sát sơ đồ mạch khuếch đại thuật toán và cho biết trong mạch có các linh kiện điện
          tử nào.
        </Callout>
      </div>

      <figure className="mt-5 overflow-hidden rounded-2xl border-2 border-[#211d35] shadow-[3px_3px_0px_#211d35]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/sites/lab-online/lessons/bai-19-ic-khuech-dai-741.jpg")}
          alt="IC khuếch đại thuật toán 741 dạng DIP"
          className="w-full object-cover"
        />
        <figcaption className="bg-[#f9f8fc] px-4 py-2 text-xs leading-relaxed text-[#5b5568]">
          IC khuếch đại thuật toán 741 dạng DIP 8 chân. Nguồn: Wikimedia Commons (Analogdesigner,
          CC BY-SA 4.0).
        </figcaption>
      </figure>

      <YoutubeEmbed
        videoId="Ui-ZBmztSaQ"
        title="Op-Amp — Cấu tạo, nguyên lí hoạt động"
        caption="Op-Amp — Cấu tạo, nguyên lí hoạt động của IC khuếch đại thuật toán (kênh Phan Thanh Minh)."
      />

      <SectionHeading>I — Giới thiệu chung</SectionHeading>

      <SubHeading>1. Khái niệm</SubHeading>
      <P>
        Khuếch đại thuật toán là mạch tích hợp có hai lối vào, một lối ra và hệ số khuếch đại lớn.
      </P>
      <P>
        Kí hiệu đầy đủ của khuếch đại thuật toán có 5 chân: lối vào đảo, lối vào không đảo, lối
        ra, nguồn dương và nguồn âm. Trong mạch nguyên lí, người ta thường sử dụng kí hiệu rút gọn
        chỉ còn 3 chân: lối vào đảo, lối vào không đảo và lối ra.
      </P>
      <P>
        Một IC khuếch đại thuật toán có thể có một hoặc nhiều khuếch đại thuật toán bên trong. Ví
        dụ IC LM741 chỉ có một khuếch đại thuật toán, còn IC LM324 có bốn khuếch đại thuật toán
        tích hợp trong cùng một vỏ.
      </P>

      <SubHeading>2. Nguyên lí làm việc</SubHeading>
      <P>
        Khuếch đại thuật toán thực hiện khuếch đại sự chênh lệch giữa điện áp lối vào đảo U₁ và
        không đảo U₂, sau đó kết quả được đưa tới lối ra. Hệ số khuếch đại A của khuếch đại thuật
        toán lớn, có thể tới 10⁶.
      </P>
      <P>
        Với hai điện áp lối vào đảo U₁ và không đảo U₂, điện áp lối ra U₃ được xác định theo công
        thức: <strong>U₃ = A(U₂ − U₁)</strong>.
      </P>

      <SectionHeading>II — Ứng dụng cơ bản của khuếch đại thuật toán</SectionHeading>
      <P>
        Khuếch đại thuật toán được kết nối với các linh kiện điện tử khác để tạo nên nhiều mạch
        ứng dụng. Các mạch ứng dụng cơ bản dưới đây đều sử dụng khuếch đại thuật toán với hệ số
        khuếch đại A bằng vô cùng.
      </P>

      <SubHeading>1. Khuếch đại đảo</SubHeading>
      <P>
        Mạch khuếch đại đảo thực hiện khuếch đại biên độ tín hiệu lối vào đảo U_vào. Hệ số khuếch
        đại của mạch phụ thuộc vào các điện trở R₁ và R₂. Mạch khuếch đại đảo có tín hiệu lối ra
        ngược pha so với tín hiệu lối vào.
      </P>
      <P>
        <strong>U_ra = −(R₂/R₁)·U_vào</strong> và hệ số khuếch đại <strong>G = R₂/R₁</strong>. Dấu
        trừ thể hiện sự ngược pha của tín hiệu lối ra so với tín hiệu lối vào.
      </P>

      <SubHeading>2. Khuếch đại không đảo</SubHeading>
      <P>
        Ngược lại với khuếch đại đảo, mạch khuếch đại không đảo có tín hiệu lối vào U_vào đưa tới
        chân không đảo. Mạch khuếch đại không đảo có tín hiệu lối ra cùng pha với tín hiệu lối
        vào.
      </P>
      <P>
        <strong>U_ra = (1 + R₂/R₁)·U_vào</strong> và hệ số khuếch đại{" "}
        <strong>G = 1 + R₂/R₁</strong>.
      </P>

      <div className="mt-6">
        <OpAmpCalculator />
      </div>

      <SubHeading>3. Cộng đảo</SubHeading>
      <P>
        Mạch cộng đảo thực hiện cộng hai tín hiệu U_vào1 và U_vào2 tại lối vào đảo với các trọng
        số khác nhau. Trọng số của mỗi tín hiệu được xác định bởi tỉ số giữa điện trở R_f với điện
        trở tương ứng R₁ và R₂.
      </P>
      <P>
        <strong>U_ra = −(R_f/R₁·U_vào1 + R_f/R₂·U_vào2)</strong>.
      </P>

      <SubHeading>4. Cộng không đảo</SubHeading>
      <P>
        Mạch cộng không đảo thực hiện cộng hai tín hiệu U_vào1 và U_vào2 tại lối vào không đảo với
        trọng số được xác định bởi các điện trở của mạch.
      </P>
      <P>
        <strong>
          U_ra = (1 + R_f/R_g)·(R₂/(R₁+R₂)·U_vào1 + R₁/(R₁+R₂)·U_vào2)
        </strong>
        .
      </P>

      <SubHeading>5. Trừ</SubHeading>
      <P>
        Mạch trừ thực hiện trừ hai tín hiệu U_vào1 và U_vào2 tại lối vào đảo và không đảo với
        trọng số. Trường hợp tín hiệu vào không đảo trừ tín hiệu vào đảo được xác định bởi các điện
        trở của mạch.
      </P>
      <P>
        <strong>
          U_ra = (R₄/(R₃+R₄))·(1 + R₂/R₁)·U_vào2 − (R₂/R₁)·U_vào1
        </strong>
        .
      </P>

      <SubHeading>6. So sánh</SubHeading>
      <P>
        Mạch so sánh thực hiện so sánh hai điện áp lối vào. Điện áp lối vào không đảo lớn hơn điện
        áp lối vào đảo thì điện áp lối ra xấp xỉ bằng nguồn dương, và ngược lại điện áp lối ra xấp
        xỉ bằng nguồn âm.
      </P>
      <P>
        Mạch so sánh đảo, với điện áp U_vào tại lối vào đảo được so sánh với điện áp ngưỡng
        U_ngưỡng tại lối vào không đảo:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Nếu U_vào &gt; U_ngưỡng thì U_ra ≈ −U_cc.</Bullet>
        <Bullet>Nếu U_vào &lt; U_ngưỡng thì U_ra ≈ U_cc.</Bullet>
      </ul>
      <P>
        Mạch so sánh không đảo, với U_vào tại lối vào không đảo và U_ngưỡng tại lối vào đảo, có kết
        quả ngược lại:
      </P>
      <ul className="mt-2 space-y-2.5">
        <Bullet>Nếu U_vào &gt; U_ngưỡng thì U_ra ≈ U_cc.</Bullet>
        <Bullet>Nếu U_vào &lt; U_ngưỡng thì U_ra ≈ −U_cc.</Bullet>
      </ul>

      <SectionHeading>Luyện tập</SectionHeading>
      <ul className="mt-2 space-y-2.5">
        <Bullet>
          Mạch khuếch đại đảo có R₁ = 1 kΩ, R₂ = 10 kΩ. Xác định hệ số khuếch đại của mạch và vẽ
          tín hiệu lối ra nếu tín hiệu lối vào là điện áp hình sin, biên độ 100 mV, tần số 1 Hz.
        </Bullet>
        <Bullet>
          Mạch trừ có R₁ = R₃ = 2 kΩ, R₂ = R₄ = 10 kΩ. Tính điện áp U_ra nếu U_vào1 = 1 V, U_vào2
          = 5 V.
        </Bullet>
        <Bullet>
          Mạch cộng không đảo có R₁ = R₂ = 1 kΩ, R_f = R_g = 10 kΩ. Tính điện áp U_ra nếu U_vào1 =
          1 V, U_vào2 = 5 V.
        </Bullet>
        <Bullet>
          Mạch cộng đảo có R_f = 3 kΩ, R₁ = 1 kΩ, R₂ = 1,5 kΩ. Tính điện áp U_ra ứng với các cặp
          giá trị (U_vào1, U_vào2): (1 V, 1 V); (2 V, 1 V); (1,5 V, 2 V); (1 V, 1,5 V).
        </Bullet>
        <Bullet>
          Mạch so sánh đảo có U_cc = 12 V, −U_cc = −12 V. Tính điện áp U_ra ứng với các cặp giá trị
          (U_vào, U_ngưỡng): (1 V, 0,5 V); (3 V, −3 V); (−5 V, 0 V); (2,5 V, 3 V).
        </Bullet>
      </ul>

      <div className="mt-5">
        <Callout variant="van-dung">
          Sử dụng các nguồn tài liệu để tìm thêm ứng dụng của khuếch đại thuật toán trong thực tế.
        </Callout>
      </div>
    </article>
  );
}
