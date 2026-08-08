import { BrowserRouter, Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"
import ScrollToHash from "@/components/ScrollToHash"
import ScrollToTop from "@/components/ScrollToTop"
import Loading from "@/components/Loading"
const MainLayout = lazy(() => import("@/layouts/MainLayout"))
const Home = lazy(() => import("@/pages/Home"))
const CategoryPage = lazy(() => import("@/pages/CategoryPage"))
const AboutPage = lazy(() => import("@/pages/AboutPage"))
const CataloguePage = lazy(() => import("@/pages/CataloguePage"))
const ProductPage = lazy(() => import("@/pages/ProductPage"))
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"))
const WorkshopPage = lazy(() => import("@/pages/WorkshopPage"))
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"))
const ShippingDeliveryPage = lazy(() => import("@/pages/ShippingDeliveryPage"))
const TermsConditionsPage = lazy(() => import("@/pages/TermsConditionsPage"))
const ReturnsRefundsPage = lazy(() => import("@/pages/ReturnsRefundsPage"))
const PaymentPolicyPage = lazy(() => import("@/pages/PaymentPolicyPage"))
const FaqsPage = lazy(() => import("@/pages/FaqsPage"))

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollToHash />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="categories/:slug" element={<CategoryPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="catalogue" element={<CataloguePage />} />
            <Route path="products/:id" element={<ProductPage />} />
            <Route path="/workshops" element={<WorkshopPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route
              path="/shipping-and-delivery"
              element={<ShippingDeliveryPage />}
            />
            <Route path="/terms-conditions" element={<TermsConditionsPage />} />
            <Route
              path="/returns-refunds-policy"
              element={<ReturnsRefundsPage />}
            />
            <Route path="/payment-policy" element={<PaymentPolicyPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default AppRoutes
