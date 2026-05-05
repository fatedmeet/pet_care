import "./globals.css";

export const metadata = {
  title: "泡泡爪宠物洗护店",
  description: "泡泡爪宠物洗护店预约与服务介绍",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
