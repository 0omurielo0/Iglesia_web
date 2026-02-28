import Layout from "@/components/layout/Layout";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const BlogDetalle = () => {
  const params = useParams();
  const slug = params.slug as string;

  const { data: post, isLoading } = useQuery({
    queryKey: ["post", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (error) {
        console.error(error);
        throw error;
      }

      return data;
    },
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="py-24 text-center">Cargando...</div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <div className="py-24 text-center">
          Publicación no encontrada
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="max-w-3xl mx-auto py-24 px-4">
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
            className="w-full rounded-xl mb-8"
          />
        )}

        <div className="prose prose-neutral max-w-none">
          {post.content}
        </div>
      </article>
    </Layout>
  );
};

export default BlogDetalle;
