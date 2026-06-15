// components/ProjectCard.tsx
interface ProjectCardProps {
  title: string;
  description: string;
  github: string;
  demo: string;
  tags: string[];
}

export default function ProjectCard({ title, description, github, demo, tags }: ProjectCardProps) {
  return (
    <div className="card robotic-card robotic-hover">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 mt-2">{description}</p>
      <div className="mt-3 flex gap-2 flex-wrap">
        {tags.map((tag) => (
          <span key={tag} className="badge">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-4 flex space-x-3">
        <a href={demo} target="_blank" rel="noopener noreferrer" className="btn">
          Live Demo
        </a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          GitHub
        </a>
      </div>
    </div>
  );
}
