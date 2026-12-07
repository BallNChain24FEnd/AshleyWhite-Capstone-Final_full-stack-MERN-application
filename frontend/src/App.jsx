// bring in our React Router components
import { Routes, Route } from "react-router-dom";

// bring in our application layouts
import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// bring in our pages
import Home from "./pages/Home";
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

                <Route
                    path="brands"
                    element={
                        <PlaceholderPage
                            title="Fashion Houses"
                            description="Explore the world's most iconic luxury fashion houses."
                        />
                    }
                />

                <Route
                    path="brands/:slug"
                    element={
                        <PlaceholderPage
                            title="Fashion House History"
                            description="Discover the heritage and influence behind each fashion house."
                        />
                    }
                />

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

                <Route
                    path="register"
                    element={
                        <PlaceholderPage
                            title="Join Couture Culture"
                            description="Become part of our global fashion community."
                        />
                    }
                />

                <Route
                    path="login"
                    element={
                        <PlaceholderPage
                            title="Welcome Back"
                            description="Sign in to your Couture Culture account."
                        />
                    }
                />

                {/* handle invalid page URLs */}
                <Route path="*" element={<NotFound />} />
            </Route>

            {/* dashboard routes */}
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
        </Routes>
    );
}

// make our App component available to other files
export default App;
