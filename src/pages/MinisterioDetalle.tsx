import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const MinisterioDetalle = () => {
  const { slug } = useParams<{ slug: string }>();

  // 🔥 MINISTERIO
  const {
    data: ministry,
    error: ministryError,
    isLoading: ministryLoading,
  } = useQuery({
    queryKey: ["ministry", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ministries")
        .select("*")
        .eq("slug", slug!)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!slug,
  });

  // 🔥 POSTS
  const {
    data: posts,
    error: postsError,
    isLoading: postsLoading,
  } = useQuery({
    queryKey: ["ministry-posts", ministry?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("ministry_id", ministry!.id)
        .order("id", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!ministry?.id,
  });

  return (
    <Layout>
      {/* HEADER */}
      <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            
            <motion.div variants={fadeUp}>
              <Button variant="ghost" asChild>
                <Link to="/ministerios">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Todos los Ministerios
                </Link>
              </Button>
            </motion.div>

            <motion.h1 className="text-4xl sm:text-6xl font-bold">
              {ministryLoading
                ? "Cargando..."
                : ministryError
                ? "Error"
                : ministry?.name}
            </motion.h1>

            {ministry?.description && (
              <motion.p className="mt-4">
                {ministry.description}
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      {/* POSTS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">

          {postsLoading ? (
            <p className="text-center">Cargando publicaciones...</p>

          ) : postsError ? (
            <p className="text-center text-red-500">
              Error al cargar publicaciones
            </p>

          ) : posts && posts.length > 0 ? (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {posts.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>

                  {/* 🔥 LINK A DETALLE */}
                  <Link to={`/blog/${post.slug}`} className="block">

                    <Card className="hover:shadow-lg transition cursor-pointer">

                      <div className="h-48 bg-muted flex items-center justify-center">
                        {post.image_url ? (
                          <img
                            src={post.image_url}
                            alt={post.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <p>Sin imagen</p>
                        )}
                      </div>

                      <CardContent className="p-6">

                        <p className="text-sm text-muted-foreground">
                          {post.created_at
                            ? new Date(post.created_at).toLocaleDateString("es-ES")
                            : "Sin fecha"}
                        </p>

                        <h3 className="text-lg font-bold">
                          {post.title}
                        </h3>

                        {post.excerpt && (
                          <p className="text-sm text-muted-foreground">
                            {post.excerpt}
                          </p>
                        )}

                      </CardContent>

                    </Card>

                  </Link>

                </motion.div>
              ))}

            </div>

          ) : (
            <p className="text-center">
              No hay publicaciones aún.
            </p>
          )}

        </div>
      </section>
    </Layout>
  );
};

export default MinisterioDetalle;