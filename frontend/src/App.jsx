import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './components/admin/AdminLayout'
import { AdminRouteGuard } from './components/admin/AdminRouteGuard'
import { AuthProvider } from './context/AuthContext'

const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
)
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  })),
)
const AdminPackagesPage = lazy(() =>
  import('./pages/admin/AdminPackagesPage').then((m) => ({
    default: m.AdminPackagesPage,
  })),
)
const AdminBookingsPage = lazy(() =>
  import('./pages/admin/AdminBookingsPage').then((m) => ({
    default: m.AdminBookingsPage,
  })),
)

function RouteFallback() {
  return (
    <div className="tt-page">
      <div className="tt-container py-5 text-center text-muted">Loading workspace...</div>
    </div>
  )
}

/**
 * Trip Tales India — W5 Admin Dashboard Router.
 */
function App() {
  return (
    <AuthProvider>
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

            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
