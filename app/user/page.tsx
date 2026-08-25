import { Suspense } from 'react';
import UserInfo from './UserInfo';

function getBaseUrl() {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return (
    process.env.NEXT_PUBLIC_APP_URL ?? `http://localhost:${process.env.PORT ?? 3000}`
  )
}

export default async function Home() {
  const res = await fetch(`${getBaseUrl()}/api/user`);
  const json = await res.json();
  const data = json.data;
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
          文件路由---user页面
          <Suspense fallback={<div>Loading...</div>}>
            <UserInfo data={data}/>
          </Suspense>
      </main>
    </div>
  );
}
