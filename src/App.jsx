import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { RedirectIfAuthenticated, RequireAdminAuth } from "./components/AuthGuard";
import { AuthProvider } from "./context/AuthContext";
import { AdminLayout } from "./layouts/AdminLayout";
import { AnnouncementsPage } from "./pages/Announcements/AnnouncementsPage";
import { CouponsPage } from "./pages/Coupons/CouponsPage";
import { CoursesPage } from "./pages/Courses/CoursesPage";
import { AdminPreviewPage } from "./pages/Dashboard/AdminPreviewPage";
import { ExamCategoriesPage } from "./pages/ExamCategories/ExamCategoriesPage";
import { LiveClassesPage } from "./pages/LiveClasses/LiveClassesPage";
import { LoginPage } from "./pages/Login/LoginPage";
import { OrdersPaymentsPage } from "./pages/OrdersPayments/OrdersPaymentsPage";
import { QuestionBankPage } from "./pages/QuestionBank/QuestionBankPage";
import { ReferralsPage } from "./pages/Referrals/ReferralsPage";
import { ReportsAnalyticsPage } from "./pages/ReportsAnalytics/ReportsAnalyticsPage";
import { SettingsPage } from "./pages/Settings/SettingsPage";
import { StudentsPage } from "./pages/Students/StudentsPage";
import { StudyMaterialPage } from "./pages/StudyMaterial/StudyMaterialPage";
import { TestSeriesDetailPage } from "./pages/TestSeries/TestSeriesDetailPage";
import { TestSeriesFormPage } from "./pages/TestSeries/TestSeriesFormPage";
import { TestSeriesPage } from "./pages/TestSeries/TestSeriesPage";
import { TestsPage } from "./pages/Tests/TestsPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RedirectIfAuthenticated />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<RequireAdminAuth />}>
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminPreviewPage />} />
              <Route path="students" element={<StudentsPage />} />
              <Route path="exam-categories" element={<ExamCategoriesPage />} />
              <Route path="courses" element={<CoursesPage />} />
              <Route path="test-series" element={<TestSeriesPage />} />
              <Route path="test-series/new" element={<TestSeriesFormPage />} />
              <Route path="test-series/:id" element={<TestSeriesDetailPage />} />
              <Route path="test-series/:id/edit" element={<TestSeriesFormPage />} />
              <Route path="tests" element={<TestsPage />} />
              <Route path="question-bank" element={<QuestionBankPage />} />
              <Route path="study-material" element={<StudyMaterialPage />} />
              <Route path="live-classes" element={<LiveClassesPage />} />
              <Route path="orders-payments" element={<OrdersPaymentsPage />} />
              <Route path="coupons" element={<CouponsPage />} />
              <Route path="referrals" element={<ReferralsPage />} />
              <Route path="announcements" element={<AnnouncementsPage />} />
              <Route path="reports" element={<ReportsAnalyticsPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export { App };
export default App;
