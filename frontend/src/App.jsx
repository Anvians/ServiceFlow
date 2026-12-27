import { createBrowserRouter, RouterProvider } from 'react-router';
import AuthForm from './components/AuthForm.jsx';
import AdminLayout from './components/layout/AdminLayout.jsx';
import PublicLayout from './components/layout/PublicLayout.jsx';
import { GuestOnly, RequireAuth } from './components/RouteGuards.jsx';
import About from './pages/About.jsx';
import Account from './pages/Account.jsx';
import BookingDetails from './pages/admin/BookingDetails.jsx';
import Bookings from './pages/admin/Bookings.jsx';
import Customers from './pages/admin/Customers.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import ServiceForm from './pages/admin/ServiceForm.jsx';
import AdminServices from './pages/admin/Services.jsx';
import BookService from './pages/BookService.jsx';
import BookingConfirmation from './pages/BookingConfirmation.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import MyBookings from './pages/MyBookings.jsx';
import CrashPage from './pages/CrashPage.jsx';
import Notifications from './pages/Notifications.jsx';
import NotFound from './pages/NotFound.jsx';
import ServiceDetails from './pages/ServiceDetails.jsx';
import Services from './pages/Services.jsx';

// A data router, because ScrollRestoration requires one.
const router = createBrowserRouter([
  {
    errorElement: <CrashPage />,
    children: [
      {
        element: <RequireAuth role="admin" />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { path: '/admin', element: <Dashboard /> },
              { path: '/admin/bookings', element: <Bookings /> },
              { path: '/admin/bookings/:id', element: <BookingDetails /> },
              { path: '/admin/services', element: <AdminServices /> },
              { path: '/admin/services/new', element: <ServiceForm /> },
              { path: '/admin/services/:id', element: <ServiceForm /> },
              { path: '/admin/customers', element: <Customers /> },
              { path: '/admin/notifications', element: <Notifications /> },
            ],
          },
        ],
      },
      {
        element: <PublicLayout />,
        children: [
          { path: '/', element: <Home /> },
          { path: '/services', element: <Services /> },
          { path: '/services/:slug', element: <ServiceDetails /> },
          { path: '/about', element: <About /> },
          { path: '/contact', element: <Contact /> },
          {
            element: <GuestOnly />,
            children: [
              { path: '/login', element: <AuthForm key="login" mode="login" /> },
              { path: '/register', element: <AuthForm key="register" mode="register" /> },
            ],
          },
          {
            element: <RequireAuth />,
            children: [
              { path: '/account', element: <Account /> },
              { path: '/notifications', element: <Notifications /> },
            ],
          },
          {
            element: <RequireAuth role="customer" />,
            children: [
              { path: '/book/:slug', element: <BookService /> },
              { path: '/my-bookings', element: <MyBookings /> },
            ],
          },
          { path: '/booking-confirmation', element: <BookingConfirmation /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
