import "./globals.css";

export const metadata = {
  title: "Bản Tin Học Đường | Vấn nạn bạo lực học đường",
  description: "Bài viết và hồ sơ câu đố về vấn nạn bạo lực học đường tại Việt Nam hiện nay."
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
