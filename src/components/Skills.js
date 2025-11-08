import React from 'react';
import './Skills.css';

const Skills = () => {
    const skills = {
        'Cloud Technologies': ['Azure', 'AWS'],
        'Tools': ['VS Code', 'PuTTY', 'Grafana', 'Ansible', 'Jenkins'],
        'Cloud & DevOps': ['Azure DevOps', 'AWS DevOps', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD Pipelines'],
        'Scripting Languages': ['PowerShell', 'Terraform', 'YAML'],
        'Operating Systems': ['Linux (Ubuntu, CentOS)', 'Windows'],
        'Networking': ['TCP/IP', 'DNS'],
        'Concepts': ['DevOps Lifecycle', 'CI/CD', 'Monitoring & Logging', 'Real-time Systems'],
        'AI & Prompt Engineering': ['Skilled at crafting effective prompts for AI models']
    };

    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>
                <div className="skills-grid">
                    {Object.entries(skills).map(([category, items], index) => (
                        <div key={index} className="skill-category">
                            <h3 className="category-title">{category}</h3>
                            <div className="skill-tags">
                                {items.map((item, itemIndex) => (
                                    <span key={itemIndex} className="skill-tag">{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;


