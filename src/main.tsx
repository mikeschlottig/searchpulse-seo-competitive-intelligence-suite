import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import '@/App.css'
import { HomePage } from '@/pages/HomePage'
import { TrafficAnalyticsPage } from '@/pages/TrafficAnalyticsPage'
import { KeywordResearchPage } from '@/pages/KeywordResearchPage'
import { CompetitiveMapPage } from '@/pages/CompetitiveMapPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/traffic-analytics",
    element: <TrafficAnalyticsPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/keyword-research",
    element: <KeywordResearchPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/competitive-map",
    element: <CompetitiveMapPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/backlink-audit",
    element: <PlaceholderPage title="Backlink Audit" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/site-audit",
    element: <PlaceholderPage title="Site Audit" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/reports-history",
    element: <PlaceholderPage title="Reports History" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/configuration",
    element: <PlaceholderPage title="Configuration" />,
    errorElement: <RouteErrorBoundary />,
  },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)