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
import BlogDetalle from "@/pages/BlogDetalle";
import Contacto from "./pages/Contacto";
import Descargas from "./pages/Descargas";
import NotFound from "./pages/NotFound";

// ADMIN
import AdminUploads from "@/pages/admin/AdminUploads";
import AdminPosts from "@/pages/admin/AdminPosts";
import AdminPostsList from "@/pages/admin/AdminPostsList";
import AdminEditPost from "./pages/admin/AdminEditPost";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>

          {/* 🌐 PÚBLICO */}
          <Route path="/" element={<Index />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/ministerios" element={<Ministerios />} />
          <Route path="/ministerios/:slug" element={<MinisterioDetalle />} />

          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetalle />} />

          <Route path="/contacto" element={<Contacto />} />
          <Route path="/descargas" element={<Descargas />} />

          {/* 🔧 ADMIN */}
          <Route path="/admin-subir" element={<AdminUploads />} />
          <Route path="/admin/posts" element={<AdminPostsList />} />
          <Route path="/admin/posts/create" element={<AdminPosts />} />
          <Route path="/admin/edit/:id" element={<AdminEditPost />} />

          {/* ❌ 404 */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;