import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const QuienesSomos = () => {
  return (
    <Layout>
      {/* Hero */}
<section className="py-24 sm:py-32 bg-black text-white">
  <div className="max-w-4xl mx-auto px-4 text-center">
    <motion.div initial="hidden" animate="visible" variants={stagger}>
      
      <motion.p 
        variants={fadeUp} 
        className="text-sm uppercase tracking-[0.3em] text-yellow-400 mb-4 font-sans">
        Conócenos
      </motion.p>

      <motion.h1 
        variants={fadeUp} 
        className="text-5xl sm:text-7xl font-bold mb-6">
        ¿Quiénes Somos?
      </motion.h1>

      <motion.p 
        variants={fadeUp} 
        className="text-lg text-gray-300 max-w-2xl mx-auto font-sans">
        Somos una comunidad de fe fundada en el amor de Cristo,
        comprometida con servir y transformar vidas.
      </motion.p>

    </motion.div>
  </div>
</section>

      {/* Historia */}
<section className="py-24 bg-white text-black">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={stagger}
    >

      <motion.h2
        variants={fadeUp}
        className="text-3xl sm:text-4xl font-bold mb-16 text-center relative inline-block"
      >
        Nuestra Historia
        <span className="block w-24 h-1 bg-yellow-400 mt-4 mx-auto"></span>
      </motion.h2>

      <div className="relative border-l-2 border-yellow-400 pl-8 space-y-16">

        {/* 1950s - Llegada de los Misioneros */}
<motion.div variants={fadeUp}>
  <div className="absolute -left-3 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white"></div>
  <h3 className="text-2xl font-bold text-yellow-500 mb-3">Década de 1950</h3>
  <p className="text-gray-700 leading-relaxed mb-4">
    A mediados del siglo XX llegaron al Perú los primeros misioneros de la 
    Convención Bautista del Sur: David y Mariana Oates, seguidos por 
    Robert y Mary Lillian Harris. Movidos por la carga por las almas, 
    comenzaron la obra en Lima y exploraron la posibilidad de extender 
    el evangelio hacia Trujillo y Arequipa.
  </p>
  <p className="text-gray-700 leading-relaxed">
    En Trujillo ya existía un grupo de creyentes influenciados por el 
    misionero Oliver Bell. La obra fue encomendada al hermano Oates, 
    y se estableció la librería bautista «La Antorcha», ubicada en la 
    plazuela Pinillos.
  </p>
</motion.div>

{/* 1956 - Fundación en Trujillo */}
<motion.div variants={fadeUp}>
  <div className="absolute -left-3 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white"></div>
  <h3 className="text-2xl font-bold text-yellow-500 mb-3">1956</h3>
  <p className="text-gray-700 leading-relaxed">
    El 1 de diciembre de 1956 llegaron a Trujillo los misioneros 
    Roy y Martha Chamlee. Poco después se iniciaron programas de 
    radio, estudios bíblicos en la librería y campañas evangelísticas.
    A pesar de muchas dificultades para conseguir local, el Señor 
    abrió puertas milagrosamente.
  </p>
</motion.div>

{/* 1958 - Estudios Bíblicos Claves */}
<motion.div variants={fadeUp}>
  <div className="absolute -left-3 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white"></div>
  <h3 className="text-2xl font-bold text-yellow-500 mb-3">1958</h3>
  <p className="text-gray-700 leading-relaxed">
    Se inició un programa sistemático de estudios de toda la Biblia 
    en la librería «La Antorcha». Entre los asistentes estuvo el 
    Dr. Melquiades Horna Marín, quien junto a su familia entregó 
    su vida a Cristo durante una campaña evangelística dirigida 
    por el pastor Sebastián Barrios.
  </p>
</motion.div>

{/* 1959 - Nacimiento Oficial */}
<motion.div variants={fadeUp}>
  <div className="absolute -left-3 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white"></div>
  <h3 className="text-2xl font-bold text-yellow-500 mb-3">Julio 1959</h3>
  <p className="text-gray-700 leading-relaxed">
    Con 19 miembros fundadores nació oficialmente la 
    Iglesia Bautista Central de Trujillo. 
    El nombre fue sugerido por el pastor Sebastián Barrios, 
    con la visión de ser una iglesia madre que multiplicara 
    nuevas congregaciones en el norte del país.
  </p>
</motion.div>

{/* Expansión */}
<motion.div variants={fadeUp}>
  <div className="absolute -left-3 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white"></div>
  <h3 className="text-2xl font-bold text-yellow-500 mb-3">Décadas siguientes</h3>
  <p className="text-gray-700 leading-relaxed mb-4">
    El Señor comenzó a añadir anexos en La Esperanza, 
    San Pedro de Lloc, San Bernardino, Llallán y Bagua Chica.
    Muchos líderes fueron levantados, entre ellos Daniel Cabrera,
    Melquiades Horna y otros fieles siervos.
  </p>
  <p className="text-gray-700 leading-relaxed">
    Con el paso del tiempo se estableció el Seminario en Trujillo,
    se consolidaron alrededor de 14 iglesias y anexos,
    y la Iglesia Central llegó a congregar cerca de 500 personas.
  </p>
</motion.div>

{/* Actualidad */}
<motion.div variants={fadeUp}>
  <div className="absolute -left-3 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white"></div>
  <h3 className="text-2xl font-bold text-yellow-500 mb-3">Actualidad</h3>
  <p className="text-gray-700 leading-relaxed">
    Hoy la obra continúa firme, guiada por pastores preparados 
    y comprometidos. La Iglesia Bautista Central sigue siendo 
    testimonio vivo de que “uno planta, otro riega, pero Dios da el crecimiento”.
  </p>
</motion.div>

      </div>
    </motion.div>
  </div>
</section>

      {/* Video */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold">Nuestra Historia en Video</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="aspect-video rounded-xl overflow-hidden border border-border shadow-lg hover:scale-[1.02] transition duration-300">            <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/LBMO_xPvEZU"
            title="Nuestra Historia en Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ></iframe>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default QuienesSomos;
