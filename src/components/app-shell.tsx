import { Outlet } from "react-router-dom";

export function AppShell() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}

export default AppShell;
