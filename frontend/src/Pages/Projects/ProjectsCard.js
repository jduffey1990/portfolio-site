function ProjectsCard({ title, tags = [], description, url }) {
  // A real href, not an onClick: crawlers only follow links. No url means the project is no longer live.
  const Card = url ? "a" : "div";
  const linkProps = url ? { href: url, target: "_blank", rel: "noopener" } : {};

  return (
    <Card className="fd-project-card" {...linkProps}>
      <div className="fd-project-card__body">
        <h3 className="fd-project-card__title">{title}</h3>
        <p className="fd-project-card__desc">{description}</p>
      </div>
      {tags.length > 0 && (
        <div className="fd-tags fd-project-card__tags">
          {tags.map(tag => (
            <span key={tag} className="fd-tag">{tag}</span>
          ))}
        </div>
      )}
      {url && (
        <div className="fd-project-card__footer">
          <span className="fd-project-card__cta">View →</span>
        </div>
      )}
    </Card>
  );
}

export default ProjectsCard;
