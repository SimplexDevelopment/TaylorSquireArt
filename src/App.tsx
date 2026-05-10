
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { PageTransition } from "./components/PageTransition";

export function App() {
  const location = useLocation();
  return (
    <Layout currentPath={location.pathname}>
      <PageTransition>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </PageTransition>
    </Layout>
  );
}
