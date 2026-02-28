import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const Descargas = () => {
  const { data: downloads, isLoading } = useQuery({
    queryKey: ["downloads"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("downloads")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const boletines = downloads?.filter((d) => d.type === "boletin") || [];
  const actaGeneral = downloads?.find((d) => d.type === "acta");

  return (
    <Layout>
      {/* HERO */}
      <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60 mb-4 font-sans"
            >
              Recursos
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-7xl font-bold"
            >
              Descargas
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Tabs defaultValue="boletines" className="w-full">
            <TabsList className="mb-10">
              <TabsTrigger value="boletines">Boletines</TabsTrigger>
              <TabsTrigger value="actas">Actas</TabsTrigger>
            </TabsList>

            {/* ================= BOLETINES ================= */}
            <TabsContent value="boletines">
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-80 bg-muted animate-pulse rounded-xl" />
                  ))}
                </div>
              ) : boletines.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {boletines.map((item) => (
                    <motion.div key={item.id} variants={fadeUp}>
                      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">

                        {/* Vista previa PDF */}
                        <div className="h-80 bg-muted">
                          <iframe
                            src={`${item.file_url}#toolbar=0`}
                            className="w-full h-full"
                            title={item.title}
                          />
                        </div>

                        {/* Info */}
                        <div className="p-6">
                          <h3 className="font-semibold text-lg mb-2">
                            {item.title}
                          </h3>

                          {item.description && (
                            <p className="text-sm text-muted-foreground mb-4">
                              {item.description}
                            </p>
                          )}

                          <p className="text-xs text-muted-foreground/60 mb-4">
                            {new Date(item.created_at).toLocaleDateString(
                              "es-ES",
                              { day: "numeric", month: "long", year: "numeric" }
                            )}
                          </p>

                          <Button asChild className="w-full">
                            <a
                              href={item.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Descargar Boletín
                            </a>
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <FileText className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">
                    No hay boletines disponibles aún.
                  </p>
                </div>
              )}
            </TabsContent>

            {/* ================= ACTAS ================= */}
            <TabsContent value="actas">
              {isLoading ? (
                <div className="h-80 bg-muted animate-pulse rounded-xl" />
              ) : actaGeneral ? (
                <div className="max-w-3xl mx-auto">
                  <Card className="overflow-hidden shadow-lg">

                    {/* Vista previa */}
                    <div className="h-[600px] bg-muted">
                      <iframe
                        src={`${actaGeneral.file_url}#toolbar=0`}
                        className="w-full h-full"
                        title={actaGeneral.title}
                      />
                    </div>

                    <div className="p-6 text-center">
                      <h3 className="text-xl font-semibold mb-4">
                        {actaGeneral.title}
                      </h3>

                      <Button size="lg" asChild>
                        <a
                          href={actaGeneral.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                        >
                          <Download className="w-5 h-5 mr-2" />
                          Descargar Actas Completas
                        </a>
                      </Button>
                    </div>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-16">
                  <FileText className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">
                    No hay actas disponibles aún.
                  </p>
                </div>
              )}
            </TabsContent>

          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Descargas;