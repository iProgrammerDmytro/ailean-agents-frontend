import { Outlet, Link } from "react-router-dom";

export default function AppLayout() {
  return (
    <>
      <nav className="p-4 border-b mb-6">
        <Link to="/" className="font-bold text-xl">
          Ailean
        </Link>
      </nav>
      <Outlet />
    </>
  );
}
