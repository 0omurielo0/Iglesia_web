import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Ministry {
  id: number;
  name: string;
}

const AdminPosts = () => {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [ministryId, setMinistryId] = useState("");
  const [ministries, setMinistries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMinistries = async () => {
      const { data, error } = await supabase
        .from("ministries")
        .select("id, name");

      if (!error && data) {
        setMinistries(data);
      }
    };

    fetchMinistries();
  }, []);

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  };

  const handleSubmit = async () => {
    if (!title || !content || !ministryId) {
      alert("Completa todos los campos obligatorios");
      return;
    }

    setLoading(true);

    const slug = generateSlug(title);

    const { error } = await supabase.from("posts").insert([
  {
    title,
    slug,
    excerpt,
    content,
    ministry_id: Number(ministryId),
    published: true,
    published_at: new Date().toISOString(),
    author: "admin",
  } as any,
]);

    setLoading(false);

    if (error) {
      alert("Error al crear publicación");
      console.error(error);
    } else {
      alert("Publicación creada correctamente");

      setTitle("");
      setExcerpt("");
      setContent("");
      setMinistryId("");
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-24 space-y-6">
        <h1 className="text-3xl font-bold">Crear Publicación</h1>

        <Input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Input
          placeholder="Extracto corto"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
        />

        <Textarea
          placeholder="Contenido completo"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
        />

        <select
          className="w-full border rounded-md p-2"
          value={ministryId}
          onChange={(e) => setMinistryId(e.target.value)}
        >
          <option value="">Selecciona un ministerio</option>

          {ministries.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? "Publicando..." : "Publicar"}
        </Button>
      </div>
    </Layout>
  );
};

export default AdminPosts;