import Layout from "@/components/layout/Layout";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["post", slug],
    enabled: !!slug,
    queryFn: async () => {
      if (!slug) return null;

      const { data, error } = await supabase
        .from("posts")
        .select(`
          id,
          title,
          slug,
          content,
          image_url,
          created_at,
          ministries (
            name,
            slug
          )
        `)
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (error) throw error;

      return data;
    },
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <p className="text-muted-foreground">Cargando publicación...</p>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <p className="text-red-500">Publicación no encontrada</p>
        </div>
      </Layout>
    );
  }

  // 🔥 ministries es un ARRAY
  const ministry = post.ministries?.[0];

  return (
    <Layout>
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          {ministry && (
            <p className="text-sm text-muted-foreground mb-2">
              {ministry.name}
            </p>
          )}

          <h1 className="text-4xl font-bold mb-4">
            {post.title}
          </h1>

          <p className="text-sm text-muted-foreground mb-6">
            {new Date(post.created_at).toLocaleDateString("es-ES", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

          {post.image_url && (
            <img
              src={post.image_url}
              alt={post.title}
              className="w-full rounded-lg mb-8"
            />
          )}

          {post.content && (
            <div className="prose max-w-none">
              {post.content}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;