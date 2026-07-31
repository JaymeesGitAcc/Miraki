import { BrowserRouter, Route, Routes } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Home from "./pages/Home"
import CategoryPage from "@/pages/CategoryPage"
import ScrollToHash from "@/components/ScrollToHash"
import ScrollToTop from "@/components/ScrollToTop"
import AboutPage from "@/pages/AboutPage"
import CataloguePage from "@/pages/CataloguePage"

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="categories/:slug" element={<CategoryPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="catalogue" element={<CataloguePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
