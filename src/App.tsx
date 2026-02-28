import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import QuienesSomos from "./pages/QuienesSomos";
import Ministerios from "./pages/Ministerios";
import MinisterioDetalle from "./pages/MinisterioDetalle";
import Blog from "./pages/Blog";
import Contacto from "./pages/Contacto";
import Descargas from "./pages/Descargas";
import NotFound from "./pages/NotFound";
import AdminUploads from "@/pages/AdminUploads";
import AdminPosts from "@/pages/admin/AdminPosts";
import BlogDetalle from "@/pages/BlogDetalle";
import BlogPost from "@/pages/BlogPost";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/ministerios" element={<Ministerios />} />
          <Route path="/ministerios/:slug" element={<MinisterioDetalle />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/descargas" element={<Descargas />} />
          <Route path="/admin-subir" element={<AdminUploads />} />
          <Route path="/admin/posts" element={<AdminPosts />} />
          <Route path="/blog/:slug" element={<BlogDetalle />} /> 
          <Route path="/blog/:slug" element={<BlogPost />} />         
          <Route path="*" element={<NotFound />} />
          
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
