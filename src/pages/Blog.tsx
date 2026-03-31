import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const Blog = () => {
  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ["all-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select(`
          id,
          title,
          slug,
          excerpt,
          image_url,
          created_at,
          ministries (
            name,
            slug
          )
        `)
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data ?? [];
    },
  });

  if (error) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <p className="text-red-500">Error cargando publicaciones</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* HERO */}
      <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60 mb-4 font-sans"
            >
              Novedades
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-7xl font-bold"
            >
              Blog
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg text-primary-foreground/70 mt-4 font-sans"
            >
              Todas las publicaciones de nuestros ministerios en un solo lugar.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* LISTA DE POSTS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* LOADING */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-80 bg-muted animate-pulse rounded-lg"
                />
              ))}
            </div>
          ) : posts.length > 0 ? (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {posts.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>
                  <Link to={`/blog/${post.slug}`} className="block h-full">
                    <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full">
                      
                      {/* IMAGEN */}
                      <div className="h-52 bg-muted overflow-hidden">
                        {post.image_url ? (
                          <img
                            src={post.image_url}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-muted-foreground/40 text-sm font-sans">
                            Sin imagen
                          </div>
                        )}
                      </div>

                      <CardContent className="p-6">
                        
                        {/* MINISTERIO */}
                        {post.ministries?.name && (
                          <span className="text-xs font-medium bg-muted px-2 py-1 rounded font-sans">
                            {post.ministries.name}
                          </span>
                        )}

                        {/* FECHA */}
                        <p className="text-xs text-muted-foreground mt-2 mb-2 font-sans">
                          {new Date(post.created_at).toLocaleDateString("es-ES", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>

                        {/* TÍTULO */}
                        <h3 className="text-lg font-semibold mb-2 group-hover:underline">
                          {post.title}
                        </h3>

                        {/* EXTRACTO */}
                        {post.excerpt && (
                          <p className="text-sm text-muted-foreground font-sans">
                            {post.excerpt}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground font-sans text-lg">
                Aún no hay publicaciones.
              </p>
              <p className="text-muted-foreground/60 text-sm mt-2 font-sans">
                Las publicaciones aparecerán aquí cuando se agreguen.
              </p>
            </div>
          )}

        </div>
      </section>
    </Layout>
  );
};

export default Blog;