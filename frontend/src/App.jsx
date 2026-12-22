import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './components/admin/AdminLayout'
import { AdminRouteGuard } from './components/admin/AdminRouteGuard'
import { AppProviders, SiteLayout } from './components'
import { HomePage } from './pages/HomePage'

const PackagesPage = lazy(() =>
  import('./pages/PackagesPage').then((m) => ({ default: m.PackagesPage })),
)
const PackageDetailsPage = lazy(() =>
  import('./pages/PackageDetailsPage').then((m) => ({ default: m.PackageDetailsPage })),
)
const BookingPage = lazy(() =>
  import('./pages/BookingPage').then((m) => ({ default: m.BookingPage })),
)
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })),
)
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage })),
)
const MyBookingsPage = lazy(() =>
  import('./pages/MyBookingsPage').then((m) => ({ default: m.MyBookingsPage })),
)
const BookingHistoryPage = lazy(() =>
  import('./pages/BookingHistoryPage').then((m) => ({ default: m.BookingHistoryPage })),
)
const BookingStatusPage = lazy(() =>
  import('./pages/BookingStatusPage').then((m) => ({ default: m.BookingStatusPage })),
)
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
)
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
)
const AdminPackagesPage = lazy(() =>
  import('./pages/admin/AdminPackagesPage').then((m) => ({ default: m.AdminPackagesPage })),
)
const AdminBookingsPage = lazy(() =>
  import('./pages/admin/AdminBookingsPage').then((m) => ({ default: m.AdminBookingsPage })),
)
const DestinationsPage = lazy(() =>
  import('./pages/DestinationsPage').then((m) => ({ default: m.DestinationsPage })),
)
const DestinationDetailPage = lazy(() =>
  import('./pages/DestinationDetailPage').then((m) => ({ default: m.DestinationDetailPage })),
)
const AttractionDetailPage = lazy(() =>
  import('./pages/AttractionDetailPage').then((m) => ({ default: m.AttractionDetailPage })),
)
const SavedTripsPage = lazy(() =>
  import('./pages/SavedTripsPage').then((m) => ({ default: m.SavedTripsPage })),
)
const TripPlannerPage = lazy(() =>
  import('./pages/TripPlannerPage').then((m) => ({ default: m.TripPlannerPage })),
)
const PackageComparePage = lazy(() =>
  import('./pages/PackageComparePage').then((m) => ({ default: m.PackageComparePage })),
)

function RouteFallback() {
  return (
    <div className="tt-page">
      <div className="tt-container">
        <div className="tt-details-skeleton" aria-busy="true" />
      </div>
    </div>
  )
}

/**
 * Root Trip Tales India application router for the traveller site and the admin desk.
 */
function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route element={<AdminRouteGuard />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/packages" element={<AdminPackagesPage />} />
                <Route path="/admin/bookings" element={<AdminBookingsPage />} />
              </Route>
            </Route>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
              <Route path="/attractions/:slug" element={<AttractionDetailPage />} />
              <Route path="/saved" element={<SavedTripsPage />} />
              <Route path="/planner" element={<TripPlannerPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/compare" element={<PackageComparePage />} />
              <Route path="/packages/:id" element={<PackageDetailsPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/book/:id" element={<BookingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/bookings" element={<MyBookingsPage />} />
              <Route path="/bookings/history" element={<BookingHistoryPage />} />
              <Route path="/bookings/:bookingId" element={<BookingStatusPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProviders>
  )
}

export default App
