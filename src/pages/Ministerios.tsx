import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const ministries = [
  {
    name: "Unión Femenil Misionera",
    slug: "union-femenil-misionera",
    desc: "Ministerio dedicado a la mujer cristiana, fortaleciendo su fe y servicio.",
    image: "/ministerios/femenil.jpg",
  },
  {
    name: "Unión Juvenil Misionera",
    slug: "union-juvenil-misionera",
    desc: "Espacio para que la juventud crezca en fe y propósito.",
    image: "/ministerios/juvenil.jpg",
  },
  {
    name: "Unión Varonil Misionera",
    slug: "union-varonil-misionera",
    desc: "Hombres comprometidos con el servicio y la palabra de Dios.",
    image: "/ministerios/varonil.jpg",
  },
  {
    name: "Evangelismo y Misiones",
    slug: "evangelismo-y-misiones",
    desc: "Llevando el mensaje del evangelio a cada rincón.",
    image: "/ministerios/evangelismo.jpg",
  },
  {
    name: "Ministerio de Niños",
    slug: "ministerio-de-ninos",
    desc: "Sembrando la semilla de la fe en los más pequeños.",
    image: "/ministerios/ninos.jpg",
  },
  {
    name: "Embajadores del Rey",
    slug: "embajadores-del-rey",
    desc: "Formando líderes jóvenes para Cristo.",
    image: "/ministerios/embajadores.jpg",
  },
  {
    name: "Sociedad Auxiliar de Niñas",
    slug: "sociedad-auxiliar-de-ninas",
    desc: "Ministerio dedicado al crecimiento espiritual de las niñas.",
    image: "/ministerios/ninas.jpg",
  },
];

const Ministerios = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 sm:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60 mb-4 font-sans"
            >
              Servicio
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-7xl font-bold">
              Ministerios
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {ministries.map((m) => (
              <motion.div key={m.slug} variants={fadeUp}>
                <Link to={`/ministerios/${m.slug}`}>
                  <Card className="h-full overflow-hidden hover:shadow-xl transition-all group">
                    
                    {/* Imagen */}
                    <div className="h-44 overflow-hidden">
                      <img
                        src={m.image}
                        alt={m.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Contenido */}
                    <div className="p-8">
                      <h3 className="text-xl font-semibold mb-3 group-hover:underline">
                        {m.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-sans mb-4">
                        {m.desc}
                      </p>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>

                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Ministerios;
