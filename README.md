# Lab Online

Nền tảng bài học & thực hành môn Công nghệ dành cho học sinh THCS — xây dựng bằng Next.js, React và Tailwind CSS.

**Demo trực tiếp:** xem phần "About" / Settings → Pages của repo này sau khi GitHub Actions deploy xong, hoặc chạy `npm run dev` ở máy để xem trực tiếp.

## Tính năng

- **Bài học** (`/bai-hoc`) — lý thuyết, sơ đồ, bảng kí hiệu theo chương trình GDPT 2018 (ví dụ: Bài 8 – Hệ thống điện trong gia đình).
- **Bài thực hành** (`/labs`) — mô phỏng tương tác, ví dụ: lắp mạch điện cầu thang với bảng mạch kéo-thả, kiểm tra mạch đúng/sai (mạch hở, chập mạch) bằng mô phỏng đồ thị thực sự.
- **Chương trình học** (`/chuong-trinh-hoc`) — sơ đồ tổng quan các mạch nội dung của chương trình.
- Giao diện phong cách neobrutalism (viền đen, bóng đổ cứng), có hiệu ứng hover "nam châm" theo con trỏ chuột.

## Chạy ở máy

Yêu cầu Node.js ≥ 24.

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Kiểm tra trước khi commit

```bash
npm run check   # lint + typecheck + build
```

## Công nghệ

Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI), Lucide icons.

## Giấy phép

MIT — xem [LICENSE](./LICENSE).
