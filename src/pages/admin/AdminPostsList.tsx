import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

interface Post {
  id: string;
  title: string;
  published: boolean;
  published_at: string | null;
  ministries?: {
    name: string;
  } | null;
}

const AdminPostsList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("posts")
      .select(`
        id,
        title,
        published,
        published_at,
        ministries(name)
      `)
      .order("published_at", { ascending: false });

    if (error) {
      console.error("Error cargando publicaciones:", error);
    }

    if (data) {
      const formattedPosts: Post[] = data.map((post: any) => ({
        id: post.id,
        title: post.title,
        published: post.published,
        published_at: post.published_at,
        ministries: post.ministries
          ? { name: post.ministries.name }
          : null
      }));

      setPosts(formattedPosts);
    }

    setLoading(false);
  };

  const deletePost = async (id: string) => {
    const confirmDelete = confirm("¿Eliminar esta publicación?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Error al eliminar");
      console.error(error);
    } else {
      fetchPosts();
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto py-24">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            Administrar Publicaciones
          </h1>

          <Button
            onClick={() => (window.location.href = "/admin/posts")}
          >
            Nueva Publicación
          </Button>
        </div>

        {loading ? (
          <p>Cargando publicaciones...</p>
        ) : posts.length === 0 ? (
          <p>No hay publicaciones aún.</p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="border rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h2 className="font-semibold text-lg">
                    {post.title}
                  </h2>

                  <p className="text-sm text-gray-500">
                    Ministerio: {post.ministries?.name || "Sin ministerio"}
                  </p>

                  <p className="text-sm text-gray-500">
                    Estado: {post.published ? "Publicado" : "Borrador"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() =>
                      (window.location.href = `/admin/edit/${post.id}`)
                    }
                  >
                    Editar
                  </Button>

                  <Button
                    variant="destructive"
                    onClick={() => deletePost(post.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminPostsList;