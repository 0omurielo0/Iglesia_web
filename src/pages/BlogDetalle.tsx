import Layout from "@/components/layout/Layout";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const BlogDetalle = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading, isError } = useQuery({
    queryKey: ["post", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select(`
          *,
          ministries ( id, name, slug )
        `)
        .eq("slug", slug!)
        .eq("published", true)
        .single();

      if (error) throw error;
      return data;
    },
  });

  // 🔄 LOADING
  if (isLoading) {
    return (
      <Layout>
        <div className="py-24 text-center text-muted-foreground">
          Cargando publicación...
        </div>
      </Layout>
    );
  }

  // ❌ ERROR
  if (isError || !post) {
    return (
      <Layout>
        <div className="py-24 text-center text-red-500">
          Publicación no encontrada
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="py-16 sm:py-24">

        {/* HERO */}
        <div className="max-w-4xl mx-auto px-4 mb-12">

          <Button asChild variant="ghost" className="mb-6">
            <Link to={`/ministerios/${post.ministries?.slug}`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a {post.ministries?.name}
            </Link>
          </Button>

          {/* 🏷 MINISTERIO */}
          {post.ministries?.name && (
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
              {post.ministries.name}
            </p>
          )}

          {/* 🧾 TÍTULO */}
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>

          {/* 📅 FECHA */}
          <p className="text-sm text-muted-foreground">
            {post.created_at
              ? new Date(post.created_at).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : ""}
          </p>
        </div>

        {/* 🖼 IMAGEN HERO */}
        {post.image_url && (
          <div className="max-w-5xl mx-auto px-4 mb-16">
            <img
              src={post.image_url}
              alt={post.title}
              className="w-full rounded-2xl shadow-lg object-cover max-h-[500px]"
            />
          </div>
        )}

        {/* 📄 CONTENIDO PRO */}
        <div className="max-w-3xl mx-auto px-4">

          <div
            className="
              prose 
              prose-lg 
              max-w-none 
              dark:prose-invert

              prose-h1:text-4xl
              prose-h2:text-2xl
              prose-h3:text-xl

              prose-p:text-gray-700
              prose-p:leading-relaxed

              prose-img:rounded-xl
              prose-img:shadow-md
              prose-img:my-8

              prose-blockquote:border-l-4
              prose-blockquote:border-primary
              prose-blockquote:pl-4
              prose-blockquote:italic
              prose-blockquote:text-lg

              prose-hr:my-12

              prose-li:my-1
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

        </div>

      </article>
    </Layout>
  );
};

export default BlogDetalle;
