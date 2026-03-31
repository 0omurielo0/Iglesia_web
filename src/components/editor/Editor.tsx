import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { supabase } from "@/integrations/supabase/client";

interface Props {
  content: string;
  setContent: (value: string) => void;
}

const Editor = ({ content, setContent }: Props) => {

  // =========================
  // 📤 SUBIR IMAGEN
  // =========================
  const uploadImage = async (file: File): Promise<string | null> => {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("posts")
      .upload(fileName, file);

    if (error) {
      alert("Error subiendo imagen");
      return null;
    }

    const { data } = supabase.storage
      .from("posts")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  // =========================
  // 🧠 EDITOR CONFIG
  // =========================
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "✍️ Escribe tu publicación... usa los botones 👆",
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-xl my-6 w-full shadow-md",
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
  });

  // =========================
  // 🖼 GALERÍA GRID
  // =========================
  const insertGallery = async (files: FileList) => {
    if (!editor) return;

    const urls: string[] = [];

    for (const file of Array.from(files)) {
      const url = await uploadImage(file);
      if (url) urls.push(url);
    }

    if (urls.length) {
      editor.chain().focus().insertContent(`
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
          ${urls.map(url => `
            <img src="${url}" class="rounded-xl w-full object-cover hover:scale-105 transition" />
          `).join("")}
        </div>
      `).run();
    }
  };

  // =========================
  // 🎞 SLIDER (CARRUSEL REAL)
  // =========================
  const insertSlider = async (files: FileList) => {
    if (!editor) return;

    const urls: string[] = [];

    for (const file of Array.from(files)) {
      const url = await uploadImage(file);
      if (url) urls.push(url);
    }

    if (urls.length) {
      editor.chain().focus().insertContent(`
        <div class="slider">
          ${urls.map(url => `
            <div class="slide">
              <img src="${url}" />
            </div>
          `).join("")}
        </div>
      `).run();
    }
  };

  // =========================
  // 🎥 YOUTUBE EMBED
  // =========================
  const addYoutube = () => {
    if (!editor) return;

    const url = prompt("Pega el link de YouTube");
    if (!url) return;

    const embed = url.replace("watch?v=", "embed/");

    editor.chain().focus().insertContent(`
      <div class="my-8 aspect-video">
        <iframe 
          src="${embed}" 
          class="w-full h-full rounded-xl"
          allowfullscreen
        ></iframe>
      </div>
    `).run();
  };

  // =========================
  // 📊 COLUMNAS
  // =========================
  const insertColumns = () => {
    if (!editor) return;

    editor.chain().focus().insertContent(`
      <div class="grid md:grid-cols-2 gap-6 my-8">
        <div><p>Columna 1...</p></div>
        <div><p>Columna 2...</p></div>
      </div>
    `).run();
  };

  // =========================
  // 📸 INPUTS
  // =========================
  const handleImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) await insertGallery(e.target.files);
  };

  const handleSlider = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) await insertSlider(e.target.files);
  };

  // =========================
  // 🧠 DRAG & DROP
  // =========================
  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;

    if (!files.length || !editor) return;

    if (files.length === 1) {
      const url = await uploadImage(files[0]);
      if (url) {
        editor.chain().focus().setImage({ src: url }).run();
      }
    } else {
      await insertGallery(files);
    }
  };

  if (!editor) return null;

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border rounded-2xl p-4 space-y-4 bg-white shadow-sm"
    >

      {/* 🔥 TOOLBAR */}
      <div className="flex flex-wrap gap-2 border-b pb-3">

        {/* TEXTO */}
        <button onClick={() => editor.chain().focus().toggleBold().run()} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          Negrita
        </button>

        <button onClick={() => editor.chain().focus().toggleItalic().run()} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          Cursiva
        </button>

        {/* TITULOS */}
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          Título
        </button>

        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          Subtítulo
        </button>

        {/* LISTA */}
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          Lista
        </button>

        {/* DESTACADO */}
        <button
          onClick={() =>
            editor.chain().focus().insertContent(`
              <blockquote class="border-l-4 border-yellow-400 pl-4 italic my-6 text-lg bg-yellow-50 p-3 rounded">
                Texto importante...
              </blockquote>
            `).run()
          }
          className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm"
        >
          Destacado
        </button>

        {/* SEPARADOR */}
        <button
          onClick={() =>
            editor.chain().focus().insertContent(`<hr class="my-10 border-gray-300" />`).run()
          }
          className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm"
        >
          Separador
        </button>

        {/* COLUMNAS */}
        <button onClick={insertColumns} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          Columnas
        </button>

        {/* YOUTUBE */}
        <button onClick={addYoutube} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 text-sm">
          YouTube
        </button>

        {/* GALERÍA */}
        <label className="px-3 py-1 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 text-sm">
          Galería
          <input type="file" hidden multiple accept="image/*" onChange={handleImages} />
        </label>

        {/* SLIDER */}
        <label className="px-3 py-1 bg-black text-white rounded cursor-pointer hover:opacity-80 text-sm">
          Slider
          <input type="file" hidden multiple accept="image/*" onChange={handleSlider} />
        </label>

      </div>

      {/* ✍️ EDITOR */}
      <EditorContent
        editor={editor}
        className="min-h-[350px] p-3 outline-none prose max-w-none"
      />

      {/* AYUDA */}
      <p className="text-xs text-muted-foreground">
        💡 Arrastra imágenes o usa los botones
      </p>

    </div>
  );
};

export default Editor;
