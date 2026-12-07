import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import Navbar from "./components/Navbar";
import NotFound from "./pages/NotFoundPage";

// Lazy load pages
const DashboardPage = lazy(
  () => import("./pages/DashboardPage")
);

const AnalyticsPage = lazy(
  () => import("./pages/AnalyticsPage")
);

function App() {

  return (

    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-6">

        <Suspense
          fallback={
            <div className="flex justify-center items-center py-20">

              <p className="text-indigo-600 font-medium">
                Loading page...
              </p>

            </div>
          }
        >

          <Routes>

            <Route
              path="/"
              element={<DashboardPage />}
            />

            <Route
              path="/analytics"
              element={<AnalyticsPage />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>

        </Suspense>

      </main>

    </div>

  );
}

export default App;