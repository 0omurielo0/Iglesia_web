import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "El nombre es requerido").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  message: z.string().trim().min(1, "El mensaje es requerido").max(2000),
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const Contacto = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("contacts").insert([{
      name: result.data.name,
      email: result.data.email,
      message: result.data.message,
    }]);
    setLoading(false);

    if (error) {
      toast({ title: "Error", description: "No se pudo enviar el mensaje. Intenta de nuevo.", variant: "destructive" });
      return;
    }

    toast({ title: "¡Mensaje enviado!", description: "Nos pondremos en contacto contigo pronto." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60 mb-4 font-sans">Escríbenos</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-7xl font-bold">Contáctanos</motion.h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-xl mx-auto px-4">
          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <motion.div variants={fadeUp} className="space-y-2">
              <Label htmlFor="name" className="font-sans">Nombre</Label>
              <Input
                id="name"
                placeholder="Tu nombre completo"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="text-sm text-destructive font-sans">{errors.name}</p>}
            </motion.div>
            <motion.div variants={fadeUp} className="space-y-2">
              <Label htmlFor="email" className="font-sans">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <p className="text-sm text-destructive font-sans">{errors.email}</p>}
            </motion.div>
            <motion.div variants={fadeUp} className="space-y-2">
              <Label htmlFor="message" className="font-sans">Mensaje</Label>
              <Textarea
                id="message"
                placeholder="Escribe tu mensaje..."
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && <p className="text-sm text-destructive font-sans">{errors.message}</p>}
            </motion.div>
            <motion.div variants={fadeUp}>
              <Button type="submit" size="lg" className="w-full font-sans" disabled={loading}>
                {loading ? "Enviando..." : <>Enviar Mensaje <Send className="w-4 h-4 ml-2" /></>}
              </Button>
            </motion.div>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
};

export default Contacto;
