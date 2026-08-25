'use client'; // 必须是客户端组件

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    // ⚠️ 必须手动提供完整的 HTML 结构
    <html lang="zh-CN">
      <body>
        <div className="flex items-center justify-center min-h-screen bg-red-50">
          <div className="text-center p-8 bg-white rounded-lg shadow-xl max-w-md">
            <h1 className="text-4xl font-bold text-red-600 mb-4">💥 系统严重错误</h1>
            <p className="text-gray-600 mb-6">
              应用发生了未知致命错误，请联系管理员或刷新页面重试。
            </p>
            <button
              onClick={() => reset()}
              className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
              强制刷新页面
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}