import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import '../assets/styles/Project.scss';

function Project() {
    return (
        <div className="projects-container" id="projects">
            <h1 className="section-title">Proyectos Personales</h1>
            <div className="projects-grid">
                {projects.map((project) => (
                    <div className="project-card" key={project.slug}>
                        <Link to={`/proyectos/${project.slug}`}>
                            <img src={project.thumbnail} className="zoom" alt={`Miniatura de ${project.title}`} />
                        </Link>
                        <h2>
                            {project.logo ? (
                                <>
                                    <img
                                        src={project.logo.light}
                                        alt={project.title}
                                        className="project-card__logo project-card__logo--light"
                                        width={1200}
                                        height={168}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <img
                                        src={project.logo.dark}
                                        alt={project.title}
                                        className="project-card__logo project-card__logo--dark"
                                        width={1200}
                                        height={168}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </>
                            ) : (
                                project.title
                            )}
                        </h2>
                        <p>{project.shortDescription}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Project;

