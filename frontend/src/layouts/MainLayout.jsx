// bring in Outlet from React Router
import { Outlet } from "react-router-dom";

// create our public application layout
function MainLayout() {
    return (
        <div className="site-layout">
            {/* navigation will be added later */}

            <main className="app">
                <Outlet />
            </main>

            {/* footer will be added later */}
        </div>
    );
}

// make our layout available to other files
export default MainLayout;
