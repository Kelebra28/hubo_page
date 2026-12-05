import cover from "@/assets/inversion_terrenos_mexico.jpg";
import thumb from "@/assets/cdmx.jpg";

export const landPost = {
  path: "/blog/inversiones-terrenos/",
  category: "Inversión Patrimonial",
  title: "Inversiones de Terrenos: ¿Por qué son el mejor refugio patrimonial en 2026?",
  excerpt: "Descubre por qué invertir en tierra sigue siendo una de las estrategias más sólidas en el mercado actual de México.",
  description: "¿Por qué invertir en terrenos en México? Descubre las ventajas de la plusvalía, seguridad patrimonial y cómo elegir el mejor terreno con la asesoría de Hugo Basurto.",
  published: "2026-04-22",
  modified: "2026-05-29",
  ogImage: "/img/inversion_terrenos_mexico.png",
  cover,
  thumb,
  intro: "Invertir en tierra ha sido, históricamente, una de las formas más seguras y rentables de construir un patrimonio. A diferencia de otros activos financieros que pueden ser volátiles, los terrenos ofrecen una estabilidad física y una tendencia de apreciación que los hace destacar, especialmente en mercados en crecimiento como el de México.",
  sections: [
    { title: "1. Plusvalía: El crecimiento natural de tu inversión", text: "La plusvalía es el incremento del valor de una propiedad a través del tiempo. En el caso de los terrenos, este incremento se da por factores externos como el desarrollo de infraestructura (nuevas carreteras, centros comerciales, hospitales) y el crecimiento de la mancha urbana. Comprar tierra \"antes de que llegue el desarrollo\" es la clave para obtener rendimientos exponenciales." },
    { title: "2. Bajo costo de mantenimiento", text: "A diferencia de una casa o un departamento, un terreno no se deteriora con el tiempo. Los costos de mantenimiento son mínimos: predial y, en algunos casos, limpieza periódica. Esto lo convierte en un activo \"pasivo\" que trabaja para ti sin requerir grandes inversiones mensuales." },
    { title: "3. Seguridad y Certidumbre Jurídica", text: "En un entorno económico incierto, poseer un título de propiedad sobre un pedazo de tierra brinda una tranquilidad que pocos activos pueden igualar. Es un bien tangible que puedes heredar, vender o desarrollar en el futuro según tus necesidades." },
    { title: "4. Flexibilidad de uso", text: "Un terreno es un lienzo en blanco. Puedes decidir construir tu casa ideal, desarrollar un proyecto comercial para rentar, o simplemente mantenerlo como reserva territorial para venderlo años después a un desarrollador." },
  ],
};

export type Post = typeof landPost;
export const posts: Post[] = [landPost];
