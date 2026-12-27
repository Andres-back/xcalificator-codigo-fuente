import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LegalFooter } from '@/components/legal/LegalFooter';
import { routes } from '@/config/routes';
import { SITE_IDENTITY } from '@/config/seo';
import { PublicSiteHeader } from './PublicSiteHeader';

const institutions = [
  {
    name: 'Institución Universitaria del Putumayo',
    logo: '/branding/uniputumayo.png',
    alt: 'Logo de UniPutumayo',
    width: 1024,
    height: 299,
    description: 'Institución pública de educación superior con sede principal en Mocoa. Su labor de formación e investigación responde a las necesidades de la región andino-amazónica.',
    linkText: 'Sitio de UniPutumayo',
    url: 'https://itp.edu.co/ITP2022/',
  },
  {
    name: 'Grupo de Investigación VirtuaLab',
    logo: '/branding/virtualab.png',
    alt: 'Logo del Grupo de Investigación VirtuaLab',
    width: 425,
    height: 173,
    description: 'Grupo de UniPutumayo que reúne investigación, docencia y extensión en torno a la Ingeniería de Sistemas. Trabaja en investigación aplicada, desarrollo de software y análisis de datos.',
    linkText: 'Sitio de VirtuaLab',
    url: 'https://virtualabitp.wordpress.com/',
  },
];

const approach = [
  ['Evaluar con evidencia', 'El docente puede consultar la respuesta original y revisar qué sustenta cada sugerencia de calificación.'],
  ['Revisar antes de publicar', 'La plataforma propone opciones de retroalimentación. El docente puede corregirlas y decide qué nota y comentarios publica.'],
  ['Acompañar el aprendizaje', 'El estudiante consulta sus resultados, identifica qué puede mejorar y sigue practicando con Xali.'],
];

export function AboutPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="min-h-dvh bg-surface text-fg">
      <PublicSiteHeader />

      <main>
        <div className="border-b border-border bg-gradient-to-br from-brand-50/75 via-surface to-sky-50/70 dark:from-brand-950/45 dark:to-sky-950/25">
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6 sm:pb-14 lg:px-8">
            <Link to={routes.home} className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-bold text-brand-700 hover:underline dark:text-brand-300">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver al inicio
            </Link>
            <div className="mt-5 grid items-center gap-7 md:grid-cols-[1.2fr_.8fr] lg:gap-12">
              <div>
                <h1 ref={titleRef} tabIndex={-1} className="font-display text-4xl font-black leading-tight tracking-tight focus:outline-none sm:text-5xl">
                  Acerca de XCalificator
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">
                  XCalificator nace como trabajo de grado de Ingeniería de Sistemas en la Institución Universitaria del Putumayo, con el acompañamiento del Grupo de Investigación VirtuaLab.
                </p>
                <a href={SITE_IDENTITY.repositoryUrl} className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-bold text-brand-700 hover:underline dark:text-brand-300">
                  <Github className="h-4 w-4" aria-hidden="true" /> Ver el código del proyecto
                </a>
              </div>
              <img src="/branding/hero-login.webp" alt="" className="aspect-[16/10] w-full rounded-3xl border border-border object-cover shadow-sm" />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <section aria-labelledby="proposito-titulo">
            <h2 id="proposito-titulo" className="font-display text-2xl font-black sm:text-3xl">Propósito del proyecto</h2>
            <p className="mt-3 max-w-3xl leading-7 text-secondary">
              Buscamos reducir el trabajo repetitivo al evaluar y facilitar una retroalimentación que le sirva al estudiante. La plataforma usa inteligencia artificial para apoyar la creación y revisión de actividades en línea, en fotografías o en PDF.
            </p>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {approach.map(([title, description]) => (
                <li key={title} className="rounded-2xl border border-border bg-surface-2/60 p-5">
                  <h3 className="font-display font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contexto-academico-titulo">
            <h2 id="contexto-academico-titulo" className="font-display text-2xl font-black sm:text-3xl">Contexto académico</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {institutions.map(({ name, logo, alt, width, height, description, linkText, url }) => (
                <article key={name} className="flex flex-col items-start rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
                  <div className="flex h-28 w-full items-center justify-center rounded-2xl border border-border bg-white px-4 py-3">
                    <img src={logo} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="max-h-full w-full max-w-64 object-contain" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold">{name}</h3>
                  <p className="mb-3 mt-2 text-sm leading-7 text-muted">{description}</p>
                  <a href={url} className="focus-ring -ml-2 mt-auto inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-brand-700 hover:underline dark:text-brand-300">
                    {linkText} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="equipo-titulo" className="rounded-3xl border border-border bg-surface-2/60 p-5 sm:p-7">
            <h2 id="equipo-titulo" className="font-display text-2xl font-black sm:text-3xl">Equipo del proyecto</h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-muted">Autores</dt>
                <dd className="mt-2 font-semibold">Daniel Felipe Mora Rosas</dd>
                <dd className="mt-1 font-semibold">Samir Andrés Ardila</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-muted">Asesor del trabajo de grado</dt>
                <dd className="mt-2 font-semibold">Jhoni Ricardo Cerón Chaves</dd>
              </div>
            </dl>
          </section>
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}
