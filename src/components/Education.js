import React from 'react';
import './Education.css';

const Education = () => {
    const education = [
        {
            degree: 'Bachelor of Technology (ECE)',
            institution: 'Kommuri Pratap Reddy Institute of Technology, Hyderabad',
            period: '2021 – 2024',
            grade: 'GPA: 7.0'
        },
        {
            degree: 'Diploma',
            institution: 'Jyothishmathi Institute of Technological Sciences, Karimnagar',
            period: '2018 – 2021',
            grade: '70%'
        },
        {
            degree: 'High School (Xth)',
            institution: 'T.S. Model School & Jr, College, Rukmapur, Choppadandi',
            period: '2017 – 2018',
            grade: 'GPA: 8.7'
        }
    ];

    return (
        <section id="education" className="education">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <div className="education-grid">
                    {education.map((edu, index) => (
                        <div key={index} className="education-card">
                            <h3 className="degree">{edu.degree}</h3>
                            <p className="institution">{edu.institution}</p>
                            <div className="education-details">
                                <span className="period">{edu.period}</span>
                                <span className="grade">{edu.grade}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;


