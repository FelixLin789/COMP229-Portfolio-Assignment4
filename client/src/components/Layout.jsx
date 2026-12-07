// Layout.jsx — shared frame for every page: Navbar on top, page content in the middle, footer at the bottom.
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

function Layout() {
    return (
        <>
            <Navbar />
            <main className="page-container">
                <Suspense fallback={<p role="status">Loading page…</p>}>
                    <Outlet />
                </Suspense>
            </main>
            <footer className="site-footer">© 2026 Wenbo Lin</footer>
        </>
    );
}

export default Layout;
