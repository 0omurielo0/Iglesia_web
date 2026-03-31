import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AdminUploads = () => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("boletin");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Selecciona un archivo");
    if (!title.trim()) return alert("El título es obligatorio");

    setLoading(true);

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;

    // 1️⃣ Subir archivo
    const { error: uploadError } = await supabase.storage
      .from("downloads")
      .upload(fileName, file);

    if (uploadError) {
      console.error(uploadError);
      alert("Error al subir archivo");
      setLoading(false);
      return;
    }

    // 2️⃣ Obtener URL pública
    const { data } = supabase.storage
      .from("downloads")
      .getPublicUrl(fileName);

    const publicUrl = data.publicUrl;

    // 3️⃣ Guardar en BD
    const { error: insertError } = await supabase
      .from("downloads")
      .insert([
        {
          title,
          description,
          file_url: publicUrl,
          type,
        },
      ]);

    setLoading(false);

    if (insertError) {
      console.error(insertError);
      alert("Error al guardar en base de datos");
      return;
    }

    alert("Documento subido correctamente");

    // reset
    setTitle("");
    setDescription("");
    setFile(null);
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto py-24 space-y-6">
        <h1 className="text-3xl font-bold">Subir Documento</h1>

        <Input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Input
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="w-full border rounded-md p-2"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="boletin">Boletín</option>
          <option value="acta">Acta</option>
        </select>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <Button onClick={handleUpload} disabled={loading}>
          {loading ? "Subiendo..." : "Subir Documento"}
        </Button>
      </div>
    </Layout>
  );
};

export default AdminUploads;
