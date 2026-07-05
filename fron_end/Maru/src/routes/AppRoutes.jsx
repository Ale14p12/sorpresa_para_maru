import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "../pages/Home";
import HomePage from "../pages/HomePage";
import { PageTransition } from "../components/transitions/PageTransition";

/**
 * Definición de rutas con transiciones animadas de Framer Motion.
 */
function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition transitionKey="home">
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/galaxy"
          element={
            <PageTransition transitionKey="galaxy">
              <HomePage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default AppRoutes;
