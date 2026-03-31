import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

const AdminEditPost = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [published, setPublished] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchPost = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      console.error(error);
      alert("Error cargando publicación");
      navigate("/admin/postslist");
      return;
    }

    setTitle(data.title || "");
    setContent(data.content || "");
    setExcerpt(data.excerpt || "");
    setPublished(data.published || false);

    setLoading(false);
  };

  const updatePost = async () => {
      console.log("URL:", import.meta.env.VITE_SUPABASE_URL); // 👈 AQUÍ

    if (!title.trim() || !content.trim()) {
      alert("Título y contenido son obligatorios");
      return;
    }

    setSaving(true);

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        content,
        excerpt,
        published,
        updated_at: new Date().toISOString()
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      console.error(error);
      alert("Error actualizando publicación");
      return;
    }

    alert("Publicación actualizada");
    navigate("/admin/postslist");
  };

  useEffect(() => {
    if (id) fetchPost();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="py-24 text-center">
          Cargando publicación...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-24 space-y-6">

        <h1 className="text-3xl font-bold">
          Editar Publicación
        </h1>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Título"
            className="w-full border p-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Extracto"
            className="w-full border p-2 rounded"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
          />

          <textarea
            placeholder="Contenido"
            className="w-full border p-2 rounded h-40"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
            />
            Publicar
          </label>

          <Button onClick={updatePost} disabled={saving}>
            {saving ? "Guardando..." : "Guardar Cambios"}
          </Button>

        </div>

      </div>
    </Layout>
  );
};

export default AdminEditPost;
