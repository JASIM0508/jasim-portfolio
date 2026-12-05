import BlurText from '../bits/TextAnimations/BlurText/BlurText';
import { useTranslation } from 'react-i18next';
import PortfolioProjects from '../reusable/PortfolioProjects';

const Project = () => {
  const { t } = useTranslation();

  return (
    <section id="projects" className="md:mt-16 w-[90%] md:w-[80%]">
      <div className="md:mb-20">
        <BlurText text={t('project.sectionLabel')} className="text-[#FCF7F8] text-2xl font-semibold mb-2" />
        <h1 className="text-3xl md:text-5xl font-semibold text-[#FCF7F8] leading-tight">{t('project.title')}</h1>
        <p className="text-red-100/60 leading-relaxed text-lg mt-4 max-w-2xl">
          {t('project.description')}
        </p>
      </div>

      <div>
        <PortfolioProjects />
      </div>
    </section>
  );
};

export default Project;