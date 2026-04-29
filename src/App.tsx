import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from "react-router-dom"
import Home from "./pages/Home"
import MainLayout from "./layout/MainLayout"
import About from "./pages/About"
import Features from "./pages/Features"
import DashboardLayout from "./layout/DashboardLayout"
import MainPage from "./pages/dashboards/MainPage"


const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(<>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />

      </Route>
      <Route path="/" element={<DashboardLayout />}>
        <Route path="/dashboard" element={<MainPage />} />
      </Route>
    </>

    )
  )
  return (
    <RouterProvider router={router} />
  )
}

export default App
