import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const navigate = useNavigate();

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
      alert("Error cargando publicaciones");
      setLoading(false);
      return;
    }

    if (data) {
      const formattedPosts: Post[] = data.map((post: any) => ({
        id: post.id,
        title: post.title,
        published: post.published,
        published_at: post.published_at,
        ministries: post.ministries
          ? { name: post.ministries.name }
          : null,
      }));

      setPosts(formattedPosts);
    }

    setLoading(false);
  };

  const deletePost = async (id: string) => {
    const confirmDelete = confirm("¿Eliminar esta publicación?");
    if (!confirmDelete) return;

    setDeletingId(id);

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", id);

    setDeletingId(null);

    if (error) {
      alert("Error al eliminar");
      console.error(error);
      return;
    }

    // 🔥 actualizar lista sin recargar todo
    setPosts((prev) => prev.filter((post) => post.id !== id));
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

          <Button onClick={() => navigate("/admin/posts/create")}>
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
                    onClick={() => navigate(`/admin/edit/${post.id}`)}
                  >
                    Editar
                  </Button>

                  <Button
                    variant="destructive"
                    onClick={() => deletePost(post.id)}
                    disabled={deletingId === post.id}
                  >
                    {deletingId === post.id ? "Eliminando..." : "Eliminar"}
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
