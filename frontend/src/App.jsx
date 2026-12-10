import { CreateChallenge, ManageChallenge } from "./pages/ManageChallenge";
import { Competitions, CompetitionDetails } from "./pages/Competitions";
import { Login, Register } from "./pages/Auth";
import { BrandDirectory, BrandHistory } from "./pages/Brands";
// bring in our routing components
import { Routes, Route, Link } from "react-router-dom";

// bring in our application layouts
import MainLayout from "./layouts/MainLayout";

// bring in our authentication routes
import { ProtectedRoute, GuestRoute } from "./components/AuthForms";

// bring in our application pages
import Home from "./pages/Home";

import Dashboard from "./pages/Dashboard";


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
                <Route path="dashboard" element={<MainLayout dashboard />}>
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

// bring in Link from React Router

// create our page for invalid URLs
function NotFound() {
    return (
        <section className="welcome">
            <p className="eyebrow">Error 404</p>

            <h1>Page Not Found</h1>

            <p className="description">
                The page you are looking for could not be found.
            </p>

            <Link to="/" className="tagline">
                Return to Home
            </Link>
        </section>
    );
}
