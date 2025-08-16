import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";  // ✅ استيراد الكونتكست
import Technology from "@/pages/p-expo2000/Technology";
import Sustainability from "@/pages/p-expo2000/Sustainability";
import Health from "@/pages/p-expo2000/Culture";
import Technology3 from "@/pages/p-expo2030/Technology3";
import Culture3 from "@/pages/p-expo2030/Culture3";
import Economy3 from "@/pages/p-expo2030/Economy3";
import Health3 from "@/pages/p-expo2030/Health3";
import Sustainability3 from "@/pages/p-expo2030/Sustainability3";
import Education3 from "@/pages/p-expo2030/Education3";
import Sustainable2010 from "@/pages/p-expo2010/Sustainable2010";
import Mobility2010 from "@/pages/p-expo2010/Mobility2010";
import Innovation2010 from "@/pages/p-expo2010/Innovation2010";
import Opportunity2020 from "@/pages/p-expo2020/Opportunity2020";
import Mobility2020 from "@/pages/p-expo2020/Mobility2020";
import Sustainability2020 from "@/pages/p-expo2020/Sustainability2020";
import Innovation2020 from "@/pages/p-expo2020/Innovation2020";


import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Expo2000 from "@/pages/Expo2000";
import Expo2010 from "@/pages/Expo2010";
import Expo2020 from "@/pages/Expo2020";
import Expo2030 from "@/pages/Expo2030";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>   {/* ✅ هنا لفينا المشروع كله */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/expo2000" element={<Expo2000 />} />
            <Route path="/expo2010" element={<Expo2010 />} />
            <Route path="/expo2020" element={<Expo2020 />} />
            <Route path="/expo2030" element={<Expo2030 />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/Sustainability" element={<Sustainability />} />
            <Route path="/health" element={<Health />} />
            <Route path="/technology3" element={<Technology3/>} />
            <Route path="/Sustainability3" element={<Sustainability3 />} />
            <Route path="/Economy3" element={<Economy3 />} />
            <Route path="/culture3" element={<Culture3 />} />
            <Route path="/health3" element={<Health3 />} />
            <Route path="/Education3" element={<Education3 />} />
            <Route path="/sustainable2010" element={<Sustainable2010 />} />
            <Route path="/mobility2010" element={<Mobility2010 />} />
            
            <Route path="/Innovation2020" element={<Innovation2020 />} />
            <Route path="/opportunity2020" element={<Opportunity2020 />} />
            <Route path="/mobility2020" element={<Mobility2020 />} />
            <Route path="/sustainability2020" element={<Sustainability2020 />} />
           
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
