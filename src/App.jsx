/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { PageRoute, ProductCategory } from './constants.js';
import { FloatingWhatsAppButton, Footer, Navbar } from './components/LayoutChrome.jsx';
import { HomePage } from './components/home/HomePage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { ProductsPage } from './pages/ProductsPage.jsx';
import { ProductPage } from './pages/ProductPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ArticlesPage } from './pages/ArticlesPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { RentalsPage } from './pages/RentalsPage.jsx';
import { MaintenancePage } from './pages/MaintenancePage.jsx';

const ROUTE_PATHS = {
  [PageRoute.Home]: '/',
  [PageRoute.Services]: '/services',
  [PageRoute.Products]: '/products',
  [PageRoute.About]: '/about',
  [PageRoute.Articles]: '/articles',
  [PageRoute.Contact]: '/contact',
  [PageRoute.Rentals]: '/rentals',
  [PageRoute.Maintenance]: '/maintenance',
};

const PATH_TO_ROUTE = Object.fromEntries(
  Object.entries(ROUTE_PATHS).map(([route, path]) => [path, route])
);

const VALID_CATEGORIES = Object.values(ProductCategory);

// يبني الرابط من اسم الصفحة + القسم المختار (للمنتجات) أو قسم الصيانة
function buildUrl(route, options = {}) {
  const params = new URLSearchParams();
  if (options.category && options.category !== ProductCategory.All) {
    params.set('category', options.category);
  }
  if (options.section) {
    params.set('section', options.section);
  }
  const query = params.toString();
  return `${ROUTE_PATHS[route] ?? '/'}${query ? `?${query}` : ''}`;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const pathname =
    location.pathname.length > 1 ? location.pathname.replace(/\/+$/, '') : location.pathname;

  // صفحة المنتج الواحد (/products/اسم-المنتج) تعتبر جزء من المنتجات في الناف بار
  const currentPage = pathname.startsWith('/products/')
    ? PageRoute.Products
    : PATH_TO_ROUTE[pathname] ?? PageRoute.Home;

  const searchParams = new URLSearchParams(location.search);
  const categoryParam = searchParams.get('category');
  const productCategory = VALID_CATEGORIES.includes(categoryParam)
    ? categoryParam
    : ProductCategory.All;
  const maintenanceSection = searchParams.get('section');

  // التنقل بين الصفحات، مع إمكانية تحديد قسم المنتجات أو قسم الصيانة
  const handleNavigate = (route, options = {}) => {
    navigate(buildUrl(route, options));
  };

  // فتح صفحة المنتج
  const handleSelectProduct = (product) => {
    navigate(`/products/${product.id}`);
  };

  // تغيير قسم المنتجات من داخل الصفحة (من غير ما نضيف خطوة جديدة في سجل المتصفح)
  const handleCategoryChange = (category) => {
    navigate(buildUrl(PageRoute.Products, { category }), { replace: true });
  };

  // الرجوع لأعلى الصفحة عند تغيير الصفحة (يشمل زر الرجوع في المتصفح)
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div dir="rtl" className="min-h-screen flex flex-col font-sans">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        productCategory={productCategory}
        maintenanceSection={maintenanceSection}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigate={handleNavigate}
                onSelectProduct={handleSelectProduct}
              />
            }
          />
          <Route path="/services" element={<ServicesPage onNavigate={handleNavigate} />} />
          <Route
            path="/products"
            element={
              <ProductsPage
                onSelectProduct={handleSelectProduct}
                category={productCategory}
                onCategoryChange={handleCategoryChange}
              />
            }
          />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/about" element={<AboutPage onNavigate={handleNavigate} />} />
          <Route path="/articles" element={<ArticlesPage onNavigate={handleNavigate} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/rentals" element={<RentalsPage />} />
          <Route
            path="/maintenance"
            element={<MaintenancePage section={maintenanceSection} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onNavigate={handleNavigate} />

      <FloatingWhatsAppButton />
    </div>
  );
}