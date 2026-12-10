// bring in Outlet from React Router
import { Outlet } from "react-router-dom";

// bring in our navigation and footer
import Navbar from "../components/Navbar";
import { Footer } from "../components/Navbar";

// create our public application layout
function MainLayout({ dashboard = false }) {
    return (
        <div className={dashboard ? "dashboard-layout" : "site-layout"}>
            <Navbar />

            <main className="app">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default MainLayout;
