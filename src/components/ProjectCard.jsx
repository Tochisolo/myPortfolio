import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./ProjectCard.css";

const ProjectCard = ({ project }) => {
  const { title, description, tech, liveUrl, githubUrl, category, status, preview, image } = project;
  return (
    <article className="project-card">
      <div className={`project-preview project-preview--${preview}`}>
        {image ? (
          <img className="project-screenshot" src={image} alt="" />
        ) : preview === "slip" ? (
          <div className="preview-phone">
            <div className="preview-phone-notch" />
            <div className="preview-brand">Slip</div>
            <div className="preview-paper"><strong>Invoice</strong><i /><i /><i /><b>₦</b></div>
          </div>
        ) : (
          <div className="preview-window">
            <div className="preview-window-bar"><i /><i /><i /></div>
            <div className="preview-window-content"><strong>Portfolio</strong><div className="preview-lines"><i /><i /><i /></div></div>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs text-primary font-semibold">{category}</span>
          {status && <span className="text-xs text-gray-400">· {status}</span>}
        </div>
        <h3 className="text-white font-display font-bold text-xl mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {tech.map(t => <span key={t} className="text-xs text-primary border border-primary/30 bg-primary/10 px-2.5 py-1 rounded-full">{t}</span>)}
        </div>
        <div className="flex flex-wrap gap-4 mt-auto">
          {githubUrl && <a className="project-link" href={githubUrl} target="_blank" rel="noopener noreferrer"><FaGithub /> Source code <span className="sr-only">for {title} (opens in new tab)</span></a>}
          {liveUrl && <a className="project-link" href={liveUrl} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /> Live demo <span className="sr-only">for {title} (opens in new tab)</span></a>}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
