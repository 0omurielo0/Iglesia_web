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
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const MinisterioDetalle = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: ministry } = useQuery({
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

  const { data: posts } = useQuery({
    queryKey: ["ministry-posts", ministry?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("ministry_id", ministry!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!ministry?.id,
  });

  return (
    <Layout>
      <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Button variant="ghost" className="text-primary-foreground/70 mb-6 font-sans" asChild>
                <Link to="/ministerios"><ArrowLeft className="w-4 h-4 mr-2" /> Todos los Ministerios</Link>
              </Button>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-6xl font-bold">
              {ministry?.name || "Cargando..."}
            </motion.h1>
            {ministry?.description && (
              <motion.p variants={fadeUp} className="text-lg text-primary-foreground/70 mt-4 font-sans">
                {ministry.description}
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts && posts.length > 0 ? (
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="h-48 bg-muted flex items-center justify-center">
                      {post.image_url ? (
                        <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                      ) : (
                        <p className="text-muted-foreground/40 text-sm font-sans">Imagen</p>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <p className="text-xs text-muted-foreground mb-2 font-sans">
                        {new Date(post.created_at).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                      <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                      {post.excerpt && <p className="text-sm text-muted-foreground font-sans">{post.excerpt}</p>}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground font-sans text-lg">Aún no hay publicaciones en este ministerio.</p>
              <p className="text-muted-foreground/60 text-sm mt-2 font-sans">Las publicaciones aparecerán aquí cuando se agreguen.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default MinisterioDetalle;
