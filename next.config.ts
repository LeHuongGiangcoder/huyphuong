import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /*
      Phục vụ thẳng file trong public/, không qua bộ tối ưu ảnh của Vercel
      (gói miễn phí đã hết lượt). Vì vậy ảnh phải được nén sẵn trước khi đặt
      vào — `~/glow-tools/glow-test.sh optimize --apply` lo việc này.
    */
    unoptimized: true,
  },
};

export default nextConfig;
