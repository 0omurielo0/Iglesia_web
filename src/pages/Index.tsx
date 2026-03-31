import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, Users, Heart, ArrowRight, Quote, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const ministriesData = [
  {
    name: "Unión Femenil Misionera",
    img: "/ministerios/femenil.jpg",
  },
  {
    name: "Unión Juvenil Misionera",
    img: "/ministerios/juvenil.jpg",
  },
  {
    name: "Unión Varonil Misionera",
    img: "/ministerios/varonil.jpg",
  },
  {
    name: "Evangelismo y Misiones",
    img: "/ministerios/evangelismo.jpg",
  },
  {
    name: "Ministerio de Niños",
    img: "/ministerios/ninos.jpg",
  },
  {
    name: "Embajadores del Rey",
    img: "/ministerios/embajadores.jpg",
  },
  {
    name: "Sociedad Auxiliar de Niñas",
    img: "/ministerios/ninas.jpg",
  },
];

const Index = () => {
  const { data: latestPosts, isLoading: loadingPosts } = useQuery({
    queryKey: ["latest-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("id, slug, title, excerpt, image_url, created_at")
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/hero-iglesia.jpg"
            alt="Iglesia Bautista Central"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 text-center max-w-4xl mx-auto px-4"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm uppercase tracking-[0.3em] mb-6 text-white/60 font-sans"
          >
            Bienvenido a
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6 tracking-tight drop-shadow-xl"
          >
            Iglesia Bautista Central
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl text-white/80 max-w-2xl mx-auto mb-4 font-sans"
          >
            Una comunidad de fe, amor y servicio dedicada a transformar vidas.
          </motion.p>

          <motion.div variants={fadeUp} className="mb-10">
            <p className="italic text-white/80 text-lg font-sans">
              “Porque donde están dos o tres congregados en mi nombre,
              allí estoy yo en medio de ellos.”
            </p>
            <p className="text-sm text-yellow-400 mt-2 font-semibold">
              Mateo 18:20
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold"
              asChild
            >
              <Link to="/quienes-somos">Conócenos</Link>
            </Button>

            <Button
              size="lg"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-300 font-semibold"
              asChild
            >
              <Link to="/contacto">Contáctanos</Link>
            </Button>

            <Button
              size="lg"
              className="bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 font-semibold"
              asChild
            >
              <a
                href="https://www.youtube.com/@IBCTrujillo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play className="w-4 h-4 mr-2" />
                Ver Transmisión
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.5,
            duration: 1,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        >
          ↓
        </motion.div>
      </section>

      {/* Transmisiones */}
<section id="transmisiones" className="py-20 sm:py-24 bg-background">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    {/* Título */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={stagger}
      className="text-center mb-12 sm:mb-16"
    >
      <motion.p
        variants={fadeUp}
        className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2 sm:mb-3 font-sans"
      >
        En vivo
      </motion.p>

      <motion.h2
        variants={fadeUp}
        className="text-3xl sm:text-5xl font-bold"
      >
        Transmisiones
      </motion.h2>
    </motion.div>

    {/* Card */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="max-w-4xl mx-auto"
    >
      <div
        className="group relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center"
        style={{ backgroundImage: "url('/transmisiones.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

        {/* Contenido */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">

          {/* Botón Play */}
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-red-600/90 backdrop-blur-md flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300">
            <Play className="w-6 h-6 sm:w-10 sm:h-10 text-white ml-1" />
          </div>

          {/* Texto */}
          <p className="text-white text-sm sm:text-xl font-semibold mt-4 sm:mt-6 mb-3 font-sans leading-snug max-w-xs sm:max-w-md">
            Mira nuestras transmisiones en vivo
          </p>

          {/* Botón */}
          <a
            href="https://www.youtube.com/@IBCTrujillo/streams"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-base px-5 sm:px-7 py-2.5 sm:py-3 rounded-full font-semibold 
            bg-white/80 backdrop-blur-md text-black 
            hover:bg-yellow-400 hover:scale-105 
            transition-all duration-300 shadow-lg"
          >
            Ver en YouTube
          </a>

          {/* Horario */}
          <p className="text-[11px] sm:text-sm text-white/70 mt-3 sm:mt-4 font-sans">
            Domingos • 10:00 AM
          </p>
        </div>

        {/* Borde */}
        <div className="absolute inset-0 rounded-3xl border border-white/10"></div>
      </div>
    </motion.div>

  </div>
</section>


      {/* Grupos */}
      <section className="py-28 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-muted-foreground mb-3"
            >
              Comunidad
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold"
            >
              Nuestros Grupos
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {[
              {
                name: "Grupo de Misiones",
                img: "/grupos/misiones.jpg",
                desc: "«Llevando la esperanza de Cristo»",
              },
              {
                name: "Grupo de Discipulado",
                img: "/grupos/discipulado.jpg",
                desc: "«Creciendo firmes en Cristo»",
              },
              {
                name: "Grupo de Damas",
                img: "/grupos/damas.jpg",
                desc: "«Mujeres firmes en FE»",
              },
              {
                name: "Grupo de Jóvenes y Adolescentes",
                img: "/grupos/jovenes.jpg",
                desc: "«Creciendo juntos en Cristo»",
              },
              {
                name: "Grupo deVarones",
                img: "/grupos/varones.jpg",
                desc: "«Hombres comprometidos con liderazgo y familia»",
              },
            ].map((group, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div className="group relative h-96 rounded-3xl overflow-hidden shadow-2xl cursor-pointer">
                  <img
                    src={group.img}
                    alt={group.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-500"></div>

                  <div className="absolute bottom-0 p-8 text-white">
                    <h3 className="text-2xl font-bold mb-3">{group.name}</h3>

                    <p className="text-base text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {group.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pastor */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div
              variants={fadeUp}
              className="relative max-w-md mx-auto lg:mx-0"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="/pastor.jpg"
                  alt="Pastor José Tello"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>

              <div className="mt-6 text-center lg:text-left">
                <h3 className="text-2xl font-bold">José Tello</h3>
                <p className="text-muted-foreground font-sans">Pastor</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3 font-sans">
                Nuestro Líder
              </p>

              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Nuestro Pastor
              </h2>

              <blockquote className="border-l-4 border-yellow-400 pl-6 italic text-lg leading-relaxed font-sans text-muted-foreground">
                «Obedeced a vuestros pastores, y sujetaos a ellos; porque ellos
                velan por vuestras almas, como quienes deben dar cuenta, para
                que puedan hacerlo con alegría, y no quejándose porque esto no
                os es provechoso»
              </blockquote>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Ministerios */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.2em] text-primary-foreground/60 mb-3 font-sans"
            >
              Servicio
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold"
            >
              Ministerios
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {ministriesData.map((m, i) => (
  <motion.div key={i} variants={fadeUp}>
    <Link
      to={`/ministerios/${m.name
        .toLowerCase()
        .replace(/ /g, "-")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")}`}
      className="group block relative h-64 rounded-2xl overflow-hidden shadow-xl"
    >
      {/* Imagen */}
      <img
        src={m.img}
        alt={m.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      {/* Texto */}
      <div className="absolute bottom-0 p-6 text-white">
        <h3 className="text-lg font-bold mb-2 group-hover:-translate-y-1 transition-all">
          {m.name}
        </h3>

        <div className="flex items-center text-sm opacity-0 group-hover:opacity-100 transition-all duration-300">
          Ver más
          <ArrowRight className="w-4 h-4 ml-2" />
        </div>
      </div>
    </Link>
  </motion.div>
))}

          </motion.div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-muted-foreground mb-3"
            >
              Vidas Transformadas
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold"
            >
              TESTIMONIOS
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-20 space-y-6"
          >
            <h3 className="text-2xl font-semibold">¿Estás bien con Dios?</h3>

            <p className="text-muted-foreground leading-relaxed text-lg">
              Para estar «bien» con Dios, primero debemos entender qué está
              «mal». La respuesta es el pecado. «No hay quien haga lo bueno, no
              hay ni siquiera uno» (Salmo 14:3). Nos hemos rebelado contra los
              mandamientos de Dios; «todos nosotros nos descarriamos como ovejas»
              (Isaías 53:6).
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-14 max-w-5xl mx-auto"
          >
            {[
              {
                name: "Alex Marquina",
                img: "/testimonios/alex.jpg",
                text: "En los Embajadores del Rey conocí más a Dios y esto me hizo ser un hombre de bien y profesional, a pesar de ser huérfano de padre. Allí encontré a mis mejores amigos con los que juntos crecimos en Fe y en sabiduría.",
              },
              {
                name: "Moisés Nicacio",
                img: "/testimonios/moises.jpg",
                text: "A los 17 años conocí a los Embajadores del Rey, donde aprendí a servir y crecí espiritualmente. Como consejero, entendí que cada niño tiene mucho que enseñarnos, y aprendí valores como la humildad, el amor y trabajo en equipo. Esta experiencia me enseñó a caminar con Cristo y a impactar vidas con propósito.",
              },
            ].map((t, i) => (
              <motion.div key={i} variants={fadeUp}>
                <div className="bg-muted/40 p-10 rounded-3xl shadow-xl h-full flex flex-col hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center mb-8">
                    <div className="w-20 h-20 rounded-full overflow-hidden mr-5 border-2 border-primary">
                      <img
                        src={t.img}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="font-semibold text-xl">{t.name}</h3>
                  </div>

                  <p className="text-muted-foreground leading-relaxed text-lg flex-grow">
                    {t.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Contacto */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <Mail className="w-12 h-12 mx-auto mb-6 text-muted-foreground" />
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-bold mb-6"
            >
              ¿Deseas conocer y aprender más de Jesús?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-muted-foreground text-lg mb-8"
            >
              Da clic al botón{" "}
              <span className="font-semibold">contactarme</span> para poder
              comunicarnos contigo.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Button size="lg" className="px-8 text-lg" asChild>
                <Link to="/contacto">
                  Contactarme
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Últimas Publicaciones */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex items-end justify-between mb-16"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3 font-sans"
              >
                Novedades
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl sm:text-5xl font-bold"
              >
                Últimas Publicaciones
              </motion.h2>
            </div>
            <motion.div variants={fadeUp} className="hidden sm:block">
              <Button variant="outline" className="font-sans" asChild>
                <Link to="/blog">
                  Ver todas <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {loadingPosts ? (
              [1, 2, 3].map((i) => (
                <motion.div key={i} variants={fadeUp}>
                  <div className="h-80 bg-muted animate-pulse rounded-lg" />
                </motion.div>
              ))
            ) : latestPosts && latestPosts.length > 0 ? (
              latestPosts.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>
                  {/* CORRECCIÓN REALIZADA AQUÍ */}
                  <Link to={`/blog/${post.slug}`}>
                    <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full">
                      <div className="h-52 bg-muted overflow-hidden">
                        {post.image_url ? (
                          <img
                            src={post.image_url}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <p className="text-muted-foreground/40 text-sm font-sans flex items-center justify-center h-full">
                            Imagen de publicación
                          </p>
                        )}
                      </div>

                      <CardContent className="p-6">
                        <p className="text-xs text-muted-foreground mb-2 font-sans">
                          {new Date(post.created_at).toLocaleDateString(
                            "es-ES",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            }
                          )}
                        </p>

                        <h3 className="text-lg font-semibold mb-2 group-hover:underline">
                          {post.title}
                        </h3>

                        {post.excerpt && (
                          <p className="text-sm text-muted-foreground font-sans">
                            {post.excerpt}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground font-sans">
                Aún no hay publicaciones.
              </p>
            )}
          </motion.div>

          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" className="font-sans" asChild>
              <Link to="/blog">Ver todas las publicaciones</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;