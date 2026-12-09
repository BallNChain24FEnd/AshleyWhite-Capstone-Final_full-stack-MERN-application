import { CreateChallenge, ManageChallenge } from "./pages/ManageChallenge";
import { Competitions, CompetitionDetails } from "./pages/Competitions";
import { Login, Register } from "./pages/Auth";
import { BrandDirectory, BrandHistory } from "./pages/Brands";
// bring in our routing components
import { Routes, Route } from "react-router-dom";

// bring in our application layouts
import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// bring in our authentication routes
import { ProtectedRoute, GuestRoute } from "./components/RouteGuards";


// bring in our application pages
import Home from "./pages/Home";






import Dashboard from "./pages/Dashboard";


import NotFound from "./pages/NotFound";

// bring in our application styles
import "./App.css";

function App() {
    return (
        <Routes>
            {/* our public fashion experience */}
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />

                <Route path="brands" element={<BrandDirectory />} />
                <Route path="brands/:slug" element={<BrandHistory />} />

                <Route path="challenges" element={<Competitions />} />
                <Route
                    path="challenges/:id"
                    element={<CompetitionDetails />}
                />

                <Route element={<GuestRoute />}>
                    <Route path="register" element={<Register />} />
                    <Route path="login" element={<Login />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Route>

            {/* our protected personal atelier */}
            <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<DashboardLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="create" element={<CreateChallenge />} />

                    <Route
                        path="challenges/:id"
                        element={<ManageChallenge />}
                    />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;
