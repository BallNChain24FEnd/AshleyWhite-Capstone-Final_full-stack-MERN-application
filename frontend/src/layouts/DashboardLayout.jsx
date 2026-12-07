// bring in Outlet from React Router
import { Outlet } from "react-router-dom";

// create our dashboard layout
function DashboardLayout() {
    return (
        <div className="dashboard-layout">
            {/* dashboard navigation will be added later */}

            <main className="app">
                <Outlet />
            </main>
        </div>
    );
}

// make our dashboard layout available to other files
export default DashboardLayout;
