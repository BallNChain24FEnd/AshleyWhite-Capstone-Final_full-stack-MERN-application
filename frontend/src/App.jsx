// bring in our React Router components
import { Routes, Route } from "react-router-dom";

// bring in our application layouts
import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// bring in our route protection components
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";

// bring in our pages
import Home from "./pages/Home";
import BrandDirectory from "./pages/BrandDirectory";
import BrandHistory from "./pages/BrandHistory";
import Register from "./pages/Register";
import Login from "./pages/Login";
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

// bring in our application styles
import "./App.css";

// create our main application component
function App() {
    return (
        <Routes>
            {/* public application routes */}
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />

                <Route path="brands" element={<BrandDirectory />} />

                <Route path="brands/:slug" element={<BrandHistory />} />

                <Route
                    path="challenges"
                    element={
                        <PlaceholderPage
                            title="Who Wore It Best?"
                            description="Explore fashion competitions and celebrate runway artistry."
                        />
                    }
                />

                <Route
                    path="challenges/:id"
                    element={
                        <PlaceholderPage
                            title="Fashion Competition"
                            description="Explore competing fashion looks and cast your vote."
                        />
                    }
                />

                {/* guest-only authentication routes */}
                <Route element={<GuestRoute />}>
                    <Route path="register" element={<Register />} />
                    <Route path="login" element={<Login />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Route>

            {/* protect our dashboard routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<DashboardLayout />}>
                    <Route
                        index
                        element={
                            <PlaceholderPage
                                title="The Atelier"
                                description="Manage your personal fashion challenges."
                            />
                        }
                    />

                    <Route
                        path="create"
                        element={
                            <PlaceholderPage
                                title="Create a Challenge"
                                description="Bring your next fashion competition to life."
                            />
                        }
                    />

                    <Route
                        path="challenges/:id"
                        element={
                            <PlaceholderPage
                                title="Manage Challenge"
                                description="Manage your fashion entries and competition details."
                            />
                        }
                    />
                </Route>
            </Route>
        </Routes>
    );
}

// make our App component available to other files
export default App;
