import { Navigate, type RouteObject } from 'react-router-dom';
import { AdminRoute } from '@/router/AdminRoute';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import { RootLayout } from '@/router/RootLayout';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { ProductsListPage } from '@/features/products/pages/ProductsListPage';
import { ProductDetailPage } from '@/features/products/pages/ProductDetailPage';
import { NewProductPage } from '@/features/products/pages/NewProductPage';
import { AcceptPlanPage } from '@/features/products/pages/AcceptPlanPage';
import { SubscriptionsPage } from '@/features/subscriptions/pages/SubscriptionsPage';
import { PaymentMethodsPage } from '@/features/subscriptions/pages/PaymentMethodsPage';
import { AdminPendingPage } from '@/features/admin/pages/AdminPendingPage';
import { AdminAppraisePage } from '@/features/admin/pages/AdminAppraisePage';
import { AdminSubscriptionsPage } from '@/features/admin/pages/AdminSubscriptionsPage';
import { CalculatorPage } from '@/features/admin/pages/CalculatorPage';
import { NotFoundPage } from '@/router/NotFoundPage';

export const routes: RouteObject[] = [
  { path: '/login', element: <LoginPage /> },
  { path: '/registro', element: <RegisterPage /> },

  {
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/productos" replace /> },
      { path: 'productos', element: <ProductsListPage /> },
      { path: 'productos/nuevo', element: <NewProductPage /> },
      { path: 'productos/:productId', element: <ProductDetailPage /> },
      { path: 'productos/:productId/aceptar', element: <AcceptPlanPage /> },
      { path: 'suscripciones', element: <SubscriptionsPage /> },
      { path: 'pagos', element: <PaymentMethodsPage /> },

      {
        path: 'admin',
        element: <AdminRoute />,
        children: [
          { index: true, element: <Navigate to="/admin/pendientes" replace /> },
          { path: 'pendientes', element: <AdminPendingPage /> },
          { path: 'tasar/:productId', element: <AdminAppraisePage /> },
          { path: 'suscripciones', element: <AdminSubscriptionsPage /> },
          { path: 'calculadora', element: <CalculatorPage /> },
        ],
      },
    ],
  },

  { path: '*', element: <NotFoundPage /> },
];
