import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";
import { Navbar } from "@/components/sites/lab-online/navbar";
import { Footer } from "@/components/sites/lab-online/footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-sm font-bold text-primary">404</p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Không tìm thấy trang
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Đường dẫn bạn yêu cầu không tồn tại trên hệ thống Lab Online.
        </p>
        <Link href="/" className={buttonVariants({ className: "mt-6 font-semibold" })}>
          Về trang chủ
        </Link>
      </main>
      <Footer />
    </div>
  );
}
