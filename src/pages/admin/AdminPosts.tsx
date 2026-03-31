import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Editor from "@/components/editor/Editor";


interface Ministry {
  id: string;
  name: string;
}

const AdminPosts = () => {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [ministryId, setMinistryId] = useState("");
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // ==========================
  // CARGAR MINISTERIOS
  // ==========================
  useEffect(() => {
    const fetchMinistries = async () => {
      const { data, error } = await supabase
        .from("ministries")
        .select("id, name")
        .order("name", { ascending: true });

      if (error) {
        console.error(error);
        alert("Error cargando ministerios");
        return;
      }

      if (data) setMinistries(data);
    };

    fetchMinistries();
  }, []);

  // ==========================
  // SLUG GENERATOR
  // ==========================
  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  };

  // ==========================
  // SUBIR IMAGEN
  // ==========================
  const uploadImage = async () => {
    if (!imageFile) return null;

    const fileName = `${Date.now()}-${imageFile.name}`;

    console.log("Subiendo imagen:", fileName);

    const { error } = await supabase.storage
      .from("posts")
      .upload(fileName, imageFile);

    if (error) {
      console.error("Error subiendo imagen:", error);
      alert("Error subiendo imagen: " + error.message);
      return null;
    }

    const { data } = supabase.storage.from("posts").getPublicUrl(fileName);

    console.log("URL pública:", data.publicUrl);

    return data.publicUrl;
  };

  // ==========================
  // PUBLICAR POST
  // ==========================
  const handleSubmit = async () => {
    console.log("CLICK en publicar");

    if (!title.trim() || !content.trim() || !ministryId) {
      alert("Completa todos los campos obligatorios");
      return;
    }

    setLoading(true);

    try {
      let slug = generateSlug(title);

      // Validar slug único
      const { data: existing } = await supabase
        .from("posts")
        .select("id")
        .eq("slug", slug);

      if (existing && existing.length > 0) {
        slug = `${slug}-${Date.now()}`;
      }

      // Subir imagen si existe
      let imageUrl = null;
      if (imageFile) {
        console.log("Intentando subir imagen...");
        imageUrl = await uploadImage();
      }

      console.log("Insertando post...");

      const { error } = await supabase.from("posts").insert([
        {
          title,
          slug,
          excerpt,
          content,
          ministry_id: ministryId,
          image_url: imageUrl,
          published: true,
          published_at: new Date().toISOString(),
          author: "admin",
        },
      ]);

      if (error) {
        console.error("ERROR INSERT:", error);
        alert("Error al guardar: " + error.message);
        return;
      }

      alert("Publicación creada correctamente 🚀");

      // 🔥 Reiniciar formulario
      setTitle("");
      setExcerpt("");
      setContent("");
      setMinistryId("");
      setImageFile(null);

    } catch (err) {
      console.error("ERROR GENERAL:", err);
      alert("Error inesperado");
    }

    setLoading(false);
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

        <div>
          <p className="text-sm mb-2">Contenido del post</p>
          <Editor content={content} setContent={setContent} />
        </div>


        {/* ⬆️ IMAGEN */}
        <div>
          <p className="text-sm mb-2">Imagen de portada</p>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />
        </div>

        {/* 🔽 SELECT DE MINISTERIOS */}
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