import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Homepage from "./pages/Homepage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
    return (
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
    );
}