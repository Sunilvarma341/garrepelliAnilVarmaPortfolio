import React from 'react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: '3-Tier Architecture',
            description: 'Designed and implemented a robust 3-Tier Architecture by provisioning three virtual machines as WEBSERVER, APPSERVER, and DBSERVER while installing NGINX, TOMCAT, and MySQL to enhance application performance.',
            technologies: ['Azure', 'NGINX', 'Tomcat', 'MySQL', 'VM']
        },
        {
            title: 'Deploy Application in Monolithic and Microservices Architecture',
            description: 'Implemented application deployment on EC2 instances, comparing monolithic (WordPress and MySQL on one instance) and microservices (separate instances) approaches.',
            technologies: ['AWS', 'EC2', 'WordPress', 'MySQL', 'Microservices']
        },
        {
            title: 'Deployed a Web Application on Amazon EC2',
            description: 'Deployed a web application on Amazon EC2 by provisioning instances, installing software, configuring security groups, and optionally utilizing Elastic IP and Elastic Load Balancer.',
            technologies: ['AWS', 'EC2', 'Elastic IP', 'ELB', 'Security Groups']
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <div className="project-technologies">
                                {project.technologies.map((tech, techIndex) => (
                                    <span key={techIndex} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;


