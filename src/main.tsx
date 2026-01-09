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
import { SiteAuditPage } from '@/pages/SiteAuditPage'
import { BacklinkAuditPage } from '@/pages/BacklinkAuditPage'
import { ReportsHistoryPage } from '@/pages/ReportsHistoryPage'
import { WebCrawlerPage } from '@/pages/WebCrawlerPage'
import { ConfigurationPage } from '@/pages/ConfigurationPage'
import { ContentGapPage } from '@/pages/ContentGapPage'
import { PPCIntelligencePage } from '@/pages/PPCIntelligencePage'
import { LocalSEOPage } from '@/pages/LocalSEOPage'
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
    path: "/content-gap",
    element: <ContentGapPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/ppc-ads",
    element: <PPCIntelligencePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/local-seo",
    element: <LocalSEOPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/backlink-audit",
    element: <BacklinkAuditPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/site-audit",
    element: <SiteAuditPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/crawler",
    element: <WebCrawlerPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/reports-history",
    element: <ReportsHistoryPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/configuration",
    element: <ConfigurationPage />,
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