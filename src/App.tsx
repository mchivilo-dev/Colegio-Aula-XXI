import React from 'react';
import { motion } from 'motion/react';
import { 
  Film, 
  MonitorPlay, 
  PenTool, 
  Users, 
  ListPlus, 
  MessageSquare, 
  Tags, 
  AlertTriangle,
  Lock,
  Search,
  CheckCircle2
} from 'lucide-react';

// Components
const Section = ({ children, className = '', id = '' }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-16 px-6 md:px-12 lg:px-24 max-w-6xl mx-auto ${className}`}>
    {children}
  </section>
);

const FadeIn = ({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-aula-dark font-sans selection:bg-aula-red selection:text-white">
      {/* Header / Hero */}
      <header className="bg-white border-b-4 border-aula-red sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="flex flex-col leading-none font-heading font-black tracking-tighter">
              <span className="text-aula-dark text-xl md:text-2xl">COLEGIO SECUNDARIO</span>
              <span className="text-aula-red text-2xl md:text-3xl">AULA XXI</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Letterboxd Logo approximation */}
            <div className="flex items-center gap-1 bg-[#202830] px-3 py-1.5 rounded text-white font-bold tracking-widest text-sm">
              <span className="text-[#00e054]">L</span>
              <span className="text-[#40bcf4]">B</span>
              <span className="text-[#ff8000]">D</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <Section className="pt-20 pb-12 text-center">
        <FadeIn>
          <div className="inline-flex items-center justify-center p-3 bg-aula-red/10 rounded-full mb-6 text-aula-red">
            <Film size={48} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-aula-dark mb-6 tracking-tight">
            Instructivo <span className="text-aula-red">Cine Club</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium text-stone-600 max-w-3xl mx-auto mb-8">
            Una nueva herramienta pedagógica en Letterboxd para integrar el cine como recurso didáctico.
          </p>
        </FadeIn>
      </Section>

      {/* Intro */}
      <Section className="bg-white rounded-3xl shadow-xl border border-stone-100 my-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-aula-yellow"></div>
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">La propuesta</h2>
          <p className="text-lg leading-relaxed mb-4 text-stone-700">
            Nace de la valiosa experiencia de colegas docentes del departamento de Inglés, quienes ya vienen trabajando con la técnica de "reviews" (reseñas) de películas y series con sus estudiantes.
          </p>
          <p className="text-lg leading-relaxed text-stone-700">
            El objetivo es crear un espacio colaborativo y dinámico que funcione como una <strong>cinemateca virtual curada por la comunidad docente</strong>, donde podamos compartir listas de películas y series que dialoguen con nuestros contenidos.
          </p>
        </FadeIn>
      </Section>

      {/* Why Letterboxd? */}
      <Section>
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-center">¿Por qué Letterboxd?</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              icon: <MonitorPlay size={32} />,
              title: "Ampliar el repertorio",
              desc: "Incorporar el cine y las series como disparadores de temas, análisis de contexto histórico o social, desarrollo de habilidades de pensamiento crítico y argumentación.",
              color: "bg-aula-blue"
            },
            {
              icon: <Tags size={32} />,
              title: "Fomentar la alfabetización digital",
              desc: "Los estudiantes se familiarizarán con el uso de una plataforma digital para la creación y gestión de contenido, aprendiendo a organizar información y a utilizar etiquetas.",
              color: "bg-aula-yellow",
              textColor: "text-aula-dark"
            },
            {
              icon: <PenTool size={32} />,
              title: "Promover la escritura",
              desc: "La elaboración de reseñas permite a los estudiantes desarrollar su capacidad de análisis, síntesis y expresión escrita, así como argumentar sus puntos de vista.",
              color: "bg-aula-red"
            },
            {
              icon: <Users size={32} />,
              title: "Crear un espacio de intercambio",
              desc: "Docentes y estudiantes podrán explorar un catálogo de contenidos curado por la comunidad educativa, enriqueciendo sus perspectivas y descubriendo nuevas propuestas.",
              color: "bg-aula-green"
            }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 h-full hover:shadow-md transition-shadow">
                <div className={`${item.color} ${item.textColor || 'text-white'} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm transform -rotate-3`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Convocatoria */}
      <Section className="bg-aula-dark text-white rounded-3xl my-12">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-aula-yellow">Convocatoria a sumarse</h2>
            <p className="text-lg text-stone-300 max-w-2xl mx-auto">
              Se trata de un espacio colaborativo en construcción para toda la comunidad educativa. ¡El Cine es el tema del año elegido por nuestros estudiantes!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/10">
              <ListPlus className="text-aula-yellow mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Creando listas</h3>
              <p className="text-stone-300 text-sm">Organicen películas y series relevantes para sus materias que trabajen en clase o recomienden.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/10">
              <MessageSquare className="text-aula-red mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Proponiendo reseñas</h3>
              <p className="text-stone-300 text-sm">Publiquen los trabajos de sus alumnos, dándoles visibilidad y reconocimiento.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/10">
              <Search className="text-aula-blue mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Explorando el perfil</h3>
              <p className="text-stone-300 text-sm">Inspírense con las listas y reseñas existentes, y descubran nuevas formas de integrar material.</p>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* Instructivo Header */}
      <Section className="pb-4">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">Instructivo de Uso</h2>
          <p className="text-center text-stone-500 text-lg">Paso a paso para docentes</p>
        </FadeIn>
      </Section>

      {/* Datos de Acceso */}
      <Section className="pt-4">
        <FadeIn>
          <div className="bg-aula-red/5 border-2 border-aula-red/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="text-aula-red" size={28} />
                <h3 className="text-2xl font-bold text-aula-red">Datos de Acceso</h3>
              </div>
              <div className="space-y-3 font-mono text-sm md:text-base bg-white p-4 rounded-xl border border-aula-red/10">
                <p><span className="font-bold text-stone-500 font-sans">Sitio web:</span> <a href="https://letterboxd.com/cineclubaula21/" target="_blank" rel="noreferrer" className="text-aula-blue hover:underline">letterboxd.com/cineclubaula21/</a></p>
                <p><span className="font-bold text-stone-500 font-sans">Usuario:</span> cineclubaula21</p>
                <p><span className="font-bold text-stone-500 font-sans">Contraseña:</span> Reviews.TICS</p>
              </div>
            </div>
            <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border-l-4 border-aula-yellow">
              <h4 className="font-bold flex items-center gap-2 mb-3 text-aula-dark">
                <AlertTriangle className="text-aula-yellow" size={20} />
                Uso Exclusivo Docentes
              </h4>
              <ul className="space-y-2 text-sm text-stone-600">
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-aula-green shrink-0 mt-0.5" /> La contraseña no debe ser compartida con estudiantes.</li>
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-aula-green shrink-0 mt-0.5" /> El uso y edición del perfil solo puede ser realizado por el equipo docente.</li>
                <li className="flex gap-2"><CheckCircle2 size={16} className="text-aula-green shrink-0 mt-0.5" /> La participación de los estudiantes estará mediada por los docentes.</li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* Funcionalidades Clave */}
      <Section>
        <FadeIn>
          <h3 className="text-3xl font-black mb-12 text-center">Funcionalidades Clave</h3>
        </FadeIn>

        {/* Armar Lista */}
        <FadeIn delay={0.1}>
          <div className="mb-16 relative">
            <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-stone-200 hidden md:block"></div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-aula-blue text-white flex items-center justify-center font-black text-2xl shadow-lg z-10 relative">1</div>
              <h4 className="text-2xl md:text-3xl font-bold">¿Cómo armar una lista temática?</h4>
            </div>
            <div className="md:pl-24 space-y-6">
              <p className="text-lg text-stone-600 mb-6">Ideales para organizar el material por materia, tema o curso y compartirlas de forma privada.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Step number="1" title="Iniciar Sesión" desc="Ingresá con los datos proporcionados arriba." />
                <Step number="2" title="Ir a Lists" desc='Hacé clic en la opción "Lists" dentro del menú de usuario.' />
                <Step number="3" title="Nueva Lista" desc='Seleccioná el botón "Start a New List".' />
                <Step number="4" title="Configurar" desc="Asigná un Nombre claro y una Descripción con el objetivo pedagógico." highlight="En 'Who can view' elegí 'Anyone with a share link' para hacerla privada." />
                <Step number="5" title="Agregar Películas" desc='Usá el buscador "ADD A FILM" para añadir títulos. ¡Atención a las versiones y años!' />
                <Step number="6" title="Compartir" desc="Copiá el enlace y pegalo como material en el Google Classroom de tu curso." />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Cargar Reseñas */}
        <FadeIn delay={0.2}>
          <div className="mb-16 relative">
            <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-stone-200 hidden md:block"></div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-aula-red text-white flex items-center justify-center font-black text-2xl shadow-lg z-10 relative">2</div>
              <h4 className="text-2xl md:text-3xl font-bold">¿Cómo cargar reseñas de estudiantes?</h4>
            </div>
            <div className="md:pl-24 space-y-6">
              <p className="text-lg text-stone-600 mb-6">Visibilizá el trabajo de tus alumnos transcribiendo sus reseñas al perfil de la escuela.</p>
              
              <div className="space-y-4">
                <RowStep number="1" title="Buscar" desc="Buscá la película sobre la cual escribió el o la estudiante." />
                <RowStep number="2" title="Reseñar" desc='Clickeá en el botón "Review or log...".' />
                <RowStep number="3" title="Pegar texto" desc="En el cuadro principal, escribí o pegá la reseña del estudiante." />
                <RowStep number="4" title="Firmar" desc='Al final del texto, agregá el nombre y la inicial del apellido. Ej: "—Reseña de María G (.CAE)".' />
                <RowStep number="5" title="Opcional" desc="Asignale una calificación (estrellas) consultando al estudiante, y agregale Etiquetas (Tags) clave." />
                <RowStep number="6" title="Guardar" desc='Clickeá en "Save" para subir la reseña.' />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Organizar Tags */}
        <FadeIn delay={0.3}>
          <div className="relative">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-aula-yellow text-aula-dark flex items-center justify-center font-black text-2xl shadow-lg z-10 relative">3</div>
              <h4 className="text-2xl md:text-3xl font-bold">¿Cómo organizar Tags/Etiquetas?</h4>
            </div>
            <div className="md:pl-24 space-y-6">
              <p className="text-lg text-stone-600 mb-6">Fundamentales para clasificar el contenido y facilitar la búsqueda por otros docentes.</p>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <h5 className="font-bold text-lg mb-4 flex items-center gap-2"><Tags size={20} className="text-aula-blue" /> Categorías sugeridas para Tags:</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TagExample category="Materia" examples={["historia", "literatura", "biología"]} />
                  <TagExample category="Curso" examples={["1º", "2º", "5º", "CAE"]} />
                  <TagExample category="Tema" examples={["segunda guerra mundial", "trabajo", "biósfera"]} />
                  <TagExample category="Género" examples={["documental", "drama histórico", "ciencia ficción"]} />
                </div>
                <div className="mt-6 p-4 bg-stone-50 rounded-xl text-sm text-stone-600 border border-stone-200">
                  <p><strong>Tip:</strong> Al escribir o editar una reseña, escribí cada tag en el campo "Tags" y presioná <strong>Enter</strong> o separalos con comas.</p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* Criterios de Curaduría */}
      <Section className="bg-stone-900 text-stone-100 rounded-t-[3rem] mt-12 pt-20 pb-24">
        <FadeIn>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-8">
              <AlertTriangle className="text-aula-yellow" size={40} />
              <h2 className="text-3xl md:text-4xl font-black text-white">Criterios para la curaduría</h2>
            </div>
            <p className="text-center text-stone-400 text-lg mb-12">
              Es fundamental tener en cuenta la clasificación por edad al sugerir películas o crear listas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700">
                <div className="text-aula-yellow font-black text-2xl mb-2">1° a 3° año</div>
                <p className="text-stone-300">Películas ATP o con calificación de edad de hasta <strong className="text-white">13 años</strong>.</p>
              </div>
              <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700">
                <div className="text-aula-red font-black text-2xl mb-2">4° y 5° año</div>
                <p className="text-stone-300">Películas con calificación de hasta <strong className="text-white">18 años</strong>.</p>
              </div>
            </div>

            <div className="bg-aula-red/10 border border-aula-red/30 p-6 rounded-2xl">
              <h3 className="text-aula-red font-bold text-xl mb-4 flex items-center gap-2">
                <AlertTriangle size={20} /> Consideraciones Especiales
              </h3>
              <ul className="space-y-4 text-stone-300">
                <li className="flex gap-3">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-aula-red shrink-0"></div>
                  <p>Si alguna película genera dudas (ej. es para mayores de 16 pero no presenta objeciones, o se trabaja anualmente por su relevancia), es fundamental <strong>consultar al coordinador del área o a la Dirección</strong> antes de su implementación.</p>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-aula-red shrink-0"></div>
                  <p>Es esencial que los docentes sean <strong>explícitos con la lista que deben buscar o la película a ver</strong> para evitar confusiones por parte de los estudiantes, ya que en el perfil habrá películas para distintos públicos.</p>
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </Section>
    </div>
  );
}

// Subcomponents
const Step = ({ number, title, desc, highlight }: { number: string, title: string, desc: string, highlight?: string }) => (
  <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col h-full">
    <div className="text-sm font-bold text-stone-400 mb-1">Paso {number}</div>
    <h5 className="font-bold text-lg mb-2 text-aula-dark">{title}</h5>
    <p className="text-stone-600 text-sm flex-grow">{desc}</p>
    {highlight && (
      <div className="mt-3 p-2 bg-aula-yellow/10 text-aula-dark text-xs font-medium rounded border border-aula-yellow/30">
        {highlight}
      </div>
    )}
  </div>
);

const RowStep = ({ number, title, desc }: { number: string, title: string, desc: string }) => (
  <div className="flex gap-4 items-start bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
    <div className="w-8 h-8 rounded-full bg-stone-100 text-stone-500 font-bold flex items-center justify-center shrink-0 text-sm">
      {number}
    </div>
    <div>
      <h5 className="font-bold text-aula-dark">{title}</h5>
      <p className="text-stone-600 text-sm">{desc}</p>
    </div>
  </div>
);

const TagExample = ({ category, examples }: { category: string, examples: string[] }) => (
  <div className="border border-stone-200 rounded-lg p-3">
    <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">{category}</div>
    <div className="flex flex-wrap gap-2">
      {examples.map(ex => (
        <span key={ex} className="px-2 py-1 bg-stone-100 text-stone-700 text-xs rounded-md font-mono">
          {ex}
        </span>
      ))}
    </div>
  </div>
);
