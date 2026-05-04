import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import MyPlans from './pages/MyPlans';
import PlanDetail from './pages/PlanDetail';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50" dir="rtl">
        {/* شريط التنقل العلوي – يظهر في كل الصفحات */}
        <Navbar />

        {/* مسارات الصفحات */}
        <main>
          <Routes>
            <Route path="/"                    element={<Home />} />
            <Route path="/properties"          element={<Properties />} />
            <Route path="/properties/:id"      element={<PropertyDetail />} />
            <Route path="/plans"               element={<MyPlans />} />
            <Route path="/plans/:id"           element={<PlanDetail />} />
            {/* أي مسار غير معروف يعود للرئيسية */}
            <Route path="*"                    element={<Home />} />
          </Routes>
        </main>

        {/* تذييل الصفحة */}
        <footer className="bg-navy-900 text-blue-200 text-center py-6 text-sm mt-12">
          <p>© 2024 عقاراتي – جميع الحقوق محفوظة</p>
          <p className="text-blue-400 text-xs mt-1">منصة عقارية ذكية لتخطيط قرارات الشراء</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
