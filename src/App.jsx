import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Homepage from "./pages/Homepage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import UtilityTypePage from "./pages/UtilityTypePage.jsx";
import BlockPage from "./pages/BlockPage.jsx";
import HouseholdPage from "./pages/HouseholdPage.jsx";
import MeterReaderPage from "./pages/MeterReaderPage.jsx";
import MeterReaderDetailPage from "./pages/MeterReaderDetailPage.jsx";
import MeterReadingPage from "./pages/MeterReadingPage.jsx";
import MeterReadingFormPage from "./pages/MeterReadingFormPage.jsx";
import HouseholdHistoryPage from "./pages/HouseholdHistoryPage.jsx";

import MeterReadingDetailPage from "./pages/MeterReadingDetailPage.jsx";

export default function App() {
    return (
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
            <Route path="utility-types" element={<UtilityTypePage />} />
            <Route path="blocks" element={<BlockPage />} />
            <Route path="households" element={<HouseholdPage />} />
            <Route path="meter-readers" element={<MeterReaderPage />} />
            <Route path="meter-readers/:id" element={<MeterReaderDetailPage />} />
            <Route path="meter-readings" element={<MeterReadingPage />} />
            <Route path="meter-readings/new" element={<MeterReadingFormPage />} />
            <Route path="meter-readings/:id" element={<MeterReadingDetailPage />} />
            <Route path="households/:unitCode/bill-payments" element={<HouseholdHistoryPage />} />
            <Route path="*" element={<NotFoundPage />} />

          </Route>
        </Routes>
    );
}