import Image from 'next/image';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { FaGithub, FaLinkedin, FaEnvelope, FaUser, FaBrain, FaLaptopCode, FaCode } from 'react-icons/fa';
import { BsPersonFillGear } from "react-icons/bs";
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ icon, label }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="flex items-center gap-4 border border-purple-500 rounded-lg px-4 py-3 transition-all hover:bg-purple-500/10"
  >
    <Image src={icon} alt={label} width={40} height={40} />
    <span className="text-purple-400 font-semibold">{label}</span>
  </motion.div>
);

const TechChip = ({ label }) => (
  <span className="px-2 py-1 text-xs rounded-full bg-purple-500/15 text-purple-200 border border-purple-500/30">
    {label}
  </span>
);

const ProjectCard = ({ p, onOpen }) => (
  <motion.button
    whileHover={{ y: -4 }}
    onClick={() => onOpen(p)}
    className="text-left bg-gray-900/60 border border-purple-500/30 rounded-2xl overflow-hidden shadow transition-all hover:shadow-purple-900/30"
  >
    <div className="relative w-full h-40 bg-black">
      <Image src={p.cover} alt={p.title} fill className="object-cover" />
    </div>
    <div className="p-4">
      <div className="flex flex-wrap gap-2 mb-3">
        {p.techs?.map((t) => <TechChip key={t} label={t} />)}
      </div>
      <h3 className="text-lg font-bold mb-1">{p.title}</h3>
      <p className="text-purple-200/90 text-sm leading-relaxed">{p.description}</p>
    </div>
  </motion.button>
);

export default function Home() {
  const [showHeader, setShowHeader] = useState(false);
  const { t } = useTranslation('common', { returnObjects: true });
  const router = useRouter();
  const changeLanguage = (lng) => {
    router.push(router.pathname, router.asPath, { locale: lng });
  };
  const [active, setActive] = useState(null);
  const projects = t('projectsData', { returnObjects: true });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const landingHeight = window.innerHeight;

      setShowHeader(scrollPosition > landingHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rawProjects = t('projectsData', { returnObjects: true });
  console.log('projectsData ->', rawProjects, 'type:', typeof rawProjects);

  const projectsList = Array.isArray(rawProjects)
    ? rawProjects
    : rawProjects && typeof rawProjects === 'object'
      ? Object.values(rawProjects)
      : [];

  return (
    <div className="relative bg-black text-white">
      {showHeader && (
        <header className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md z-50 px-6 py-3 flex justify-between items-center shadow-md transition-all">

          {/* Menu */}
          <nav className="flex gap-10 text-sm md:text-base text-gray-300">
            <p onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-purple-400 cursor-pointer"> {t('about')} </p>
            <p onClick={() => document.getElementById('soft-skills')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-purple-400 cursor-pointer"> {t('softSkills')} </p>
            <p onClick={() => document.getElementById('hard-skills')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-purple-400 cursor-pointer"> {t('hardSkills')} </p>
            <p onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-purple-400 cursor-pointer"> {t('services')} </p>
            <p onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-purple-400 cursor-pointer"> {t('projects')} </p>
          </nav>

          {/* Idiomas */}
          <div className="flex space-x-2">
            <button onClick={() => changeLanguage('pt')} className="hover:ring-400/80 hover:scale-105 transition-transform duration-200"><Image src="/flags/br.png" width={30} height={18} alt="Português" /></button>
            <button onClick={() => changeLanguage('en')} className="hover:ring-400/80 hover:scale-105 transition-transform duration-200"><Image src="/flags/us.png" width={30} height={18} alt="English" /></button>
            <button onClick={() => changeLanguage('fr')} className="hover:ring-400/80 hover:scale-105 transition-transform duration-200"><Image src="/flags/fr.png" width={30} height={18} alt="Français" /></button>
          </div>
        </header>
      )}

      {/* --- PRIMEIRA SEÇÃO: LANDING --- */}
      <section className="h-screen flex flex-col items-center justify-center relative bg-slate-950">
        {/* Seletor de idiomas */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <button onClick={() => changeLanguage('pt')} className="hover:ring-400/80 hover:scale-105 transition-transform duration-200"><Image src="/flags/br.png" width={35} height={20} alt="Português" /></button>
          <button onClick={() => changeLanguage('en')} className="hover:ring-400/80 hover:scale-105 transition-transform duration-200"><Image src="/flags/us.png" width={35} height={20} alt="English" /></button>
          <button onClick={() => changeLanguage('fr')} className="hover:ring-400/80 hover:scale-105 transition-transform duration-200"><Image src="/flags/fr.png" width={35} height={20} alt="Français" /></button>
        </div>

        {/* Foto de perfil */}
        <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-purple-400 mb-4 mx-auto">
          <Image src="/profile.jpg" alt="Foto de perfil" fill className="object-cover object-center" />
        </div>

        {/* Nome e título */}
        <h1 className="text-4xl font-bold text-center">{t('name')}</h1>
        <p className="text-2xl text-center text-gray-300">&lt;{t('title')}&gt;</p>

        {/* Ícones sociais */}
        <div className="flex space-x-8 mt-6 text-gray-400 text-3xl">
          <a href="https://github.com/beamstriz" target="_blank" className="hover:text-white"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/anamotasoa" target="_blank" className="hover:text-white"><FaLinkedin /></a>
          <a href="anamotasoa@gmail.com" className="hover:text-white"><FaEnvelope /></a>
          {/* <a href="https://wa.me/seunumerowhatsapp" target="_blank" className="hover:text-white"><FaWhatsapp /></a> */}
        </div>

        {/* Menu */}
        <div className="mt-12 space-y-6 text-center text-gray-300 text-xl">
          <p onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2  text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-300">
            <FaUser /> {t('about')}
          </p>
          <p onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2  text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-300">
            <FaCode /> {t('projects')}
          </p>
          <p onClick={() => document.getElementById('soft-skills')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2  text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-300">
            <FaBrain /> {t('softSkills')}
          </p>
          <p onClick={() => document.getElementById('hard-skills')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2  text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-300">
            <BsPersonFillGear /> {t('hardSkills')}
          </p>
          <p onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center justify-center gap-2  text-gray-300 hover:text-purple-400 cursor-pointer transition-colors duration-300">
            <FaLaptopCode /> {t('services')}
          </p>
        </div>

        {/* Rodapé */}
        <footer className="absolute bottom-4 text-gray-500 text-sm">
          © 2024 Ana Beatriz Mota Soares
        </footer>
      </section>

      <motion.section
        id="about"
        className="min-h-screen flex items-center px-6 bg-slate-900"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.5 }}
      >
        <div className="max-w-4xl w-full mx-auto">
          {/* Título */}
          <h2 className="text-4xl font-bold mb-4 text-left">{t('aboutMeTitle')}</h2>
          <div className="h-[2px] w-24 bg-purple-400 mb-8" />

          {/* Texto 1 - Destaque */}
          <p className="text-2xl text-purple-200 font-semibold mb-6">{t('aboutMeText1')}</p>

          {/* Texto 2  */}
          <div className="rounded-lg border border-purple-400/40 bg-black/30 p-4 mb-6">
            <p className="text-gray-200">{t('aboutMeText2')}</p>
          </div>

          {/* Texto 3 */}
          <p className="text-gray-200 mb-4">{t('aboutMeText3')}</p>

          {/* Texto 4 */}
          <p className="text-gray-200 mb-6">{t('aboutMeText4')}</p>

          {/* Chips */}
          <div className="flex flex-wrap gap-2 mb-10">
            <span className="px-3 py-1 text-sm rounded-full bg-purple-500/15 text-purple-200 border border-purple-500/30">Java • Spring Boot</span>
            <span className="px-3 py-1 text-sm rounded-full bg-purple-500/15 text-purple-200 border border-purple-500/30">AWS (certificada)</span>
            <span className="px-3 py-1 text-sm rounded-full bg-purple-500/15 text-purple-200 border border-purple-500/30">IA & automação</span>
            <span className="px-3 py-1 text-sm rounded-full bg-purple-500/15 text-purple-200 border border-purple-500/30">Remoto</span>
          </div>

          <a
            href="/cv/ana-beatriz-cv.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border border-purple-500 bg-purple-500/10 px-6 py-3 text-purple-200 hover:bg-purple-500/20 transition"
          >
            ⬇️ {t('downloadCV', 'Download CV')}
          </a>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        className="py-20 bg-slate-950"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-2">
            {t('projectsSectionTitle', 'Projetos')}
          </h2>
          <p className="text-center text-purple-200/80 mb-10">
            {t('projectsSectionSubtitle', 'Ao clicar em um card você verá um modal com mais detalhes.')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectsList.map((p) => (
              <ProjectCard key={p.id} p={p} onOpen={setActive} />
            ))}
          </div>

          {projectsList.length === 0 && (
            <p className="text-center text-purple-200/70 mt-6">
              Nenhum projeto encontrado para este idioma.
            </p>
          )}

        </div>

        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-slate-900 border border-purple-500/30 rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="relative w-full h-52 bg-black">
                <Image src={active.cover} alt={active.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {active.techs?.map((t) => <TechChip key={t} label={t} />)}
                </div>
                <h3 className="text-2xl font-bold mb-2">{active.title}</h3>
                <p className="text-purple-200/90 leading-relaxed mb-6">{active.longText}</p>

                <div className="flex gap-3">
                  {active.links?.demo && (
                    <a
                      href={active.links.demo}
                      target="_blank"
                      className="px-4 py-2 rounded-lg border border-purple-500 bg-purple-500/10 hover:bg-purple-500/20"
                    >
                      Demo
                    </a>
                  )}
                  {active.links?.repo && (
                    <a
                      href={active.links.repo}
                      target="_blank"
                      className="px-4 py-2 rounded-lg border border-purple-500/40 hover:bg-purple-500/10"
                    >
                      Repositório
                    </a>
                  )}
                  <button
                    onClick={() => setActive(null)}
                    className="ml-auto px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.section>

      {/* --- TERCEIRA SEÇÃO: SOFT SKILLS --- */}
      <motion.section
        id="soft-skills"
        className="min-h-screen flex flex-col items-center justify-center px-6 bg-slate-950"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: false, amount: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-10">{t('softSkillsSectionTitle')}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
          {['comunicacao', 'trabalhoEquipe', 'adaptabilidade', 'resolucaoProblemas'].map((skill, index) => (
            <motion.div
              key={skill}
              className="border border-purple-400 p-15 rounded-lg bg-gray-900 shadow-md"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3 className="text-xl font-bold mb-2 text-cyan-200">{t(`skills.${skill}.titulo`)}</h3>
              <p className="text-purple-300 text-justify leading-relaxed">{t(`skills.${skill}.descricao`)}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* --- QUARTA SEÇÃO: HARD SKILLS --- */}
      <motion.section
        id="hard-skills"
        className="py-20 bg-black text-white bg-slate-900"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: false, amount: 0.5 }}
      >
        <h2 className="text-4xl font-bold text-center mb-12">Hard Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">

          {/* COLUNA FRONTEND */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Frontend</h3>
            <div className="space-y-4">
              <SkillCard icon="/react.png" label="React" />
              <SkillCard icon="/html.png" label="HTML" />
              <SkillCard icon="/css.png" label="CSS" />
              <SkillCard icon="/js.png" label="JavaScript" />
            </div>
          </div>

          {/* COLUNA BACKEND */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Backend</h3>
            <div className="space-y-4">
              <SkillCard icon="/java.png" label="Java" />
              <SkillCard icon="/spring.png" label="Spring" />
              <SkillCard icon="/database.png" label="Database SQL e NoSQL" />
              <SkillCard icon="/git.png" label="Git" />
            </div>
          </div>

          {/* COLUNA EXTRAS */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Extras</h3>
            <div className="space-y-4">
              <SkillCard icon="/aws.png" label="AWS" />
              <SkillCard icon="/docker.png" label="Docker" />
            </div>
          </div>
        </div>
      </motion.section>

      {/* --- QUINTA SEÇÃO: HARD SKILLS --- */}
      <motion.section
        id="services"
        className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-slate-950 text-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-12">{t('contractedServicesSectionTitle')}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
          {['criacaoSites', 'criacaoLanding', 'otimizacaoSEO', 'consumoAPI'].map((key) => (
            <motion.div
              key={key}
              className="border border-purple-500 p-6 rounded-lg hover:scale-105 transition-transform duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-xl font-bold text-purple-400 mb-4">{t(`contractedServices.${key}.titulo`)}</h3>
              <p className="text-purple-300 leading-relaxed">{t(`contractedServices.${key}.descricao`)}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div >
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}

