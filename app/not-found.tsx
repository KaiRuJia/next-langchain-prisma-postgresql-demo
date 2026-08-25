
// 作用：当资源不存在时展示 404 UI。
// 规范：默认是服务端组件。有两种触发方式【全局 404 ｜ 局部 404】
import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">哎呀，你访问的页面不存在！</p>
      <Link href="/" className="text-blue-500 hover:underline">
        返回首页
      </Link>
    </div>
  );
}