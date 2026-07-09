import React from 'react';
import { FaHandHoldingHeart, FaBookOpen, FaPaw, FaDove, FaLeaf, FaBriefcase } from 'react-icons/fa';
import ProjectCard from '../ProjectCard/ProjectCard';
import './Projects.css';

export default function Projects() {
  const projectsData = [
    {
      title: 'Project SEVA',
      tag: 'Humanitarian Relief',
      icon: <FaHandHoldingHeart />,
      image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738236132.jpg',
      desc: 'Supporting underprivileged families through immediate food distribution, clothing drives, clean water access, and comprehensive humanitarian support during crises.',
      impact: 'Distributed meals and clothing to hundreds of vulnerable households across multiple communities.'
    },
    {
      title: 'Project BACHPANSHALA',
      tag: 'Education',
      icon: <FaBookOpen />,
      image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738235951.jpg',
      desc: 'Providing high-quality education, modern learning kits, interactive tutoring, and primary academic infrastructure for children from underserved communities.',
      impact: 'Enrolled children in structured classrooms, introducing fundamental literacy and life-skills.'
    },
    {
      title: 'Project JEEV',
      tag: 'Animal Welfare',
      icon: <FaPaw />,
      image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738235697.jpg',
      desc: 'Conducting animal rescues, daily feeding programs, medical support, vaccinations, and shelter protection initiatives for stray and injured animals.',
      impact: 'Regularly feeding stray animals and facilitating critical veterinary care/rescues.'
    },
    {
      title: 'Project UDAAN',
      tag: 'Women Empowerment',
      icon: <FaDove />,
      image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738235638.jpg',
      desc: 'Empowering women through structured vocational workshops, basic education, financial literacy seminars, and self-defense training programs.',
      impact: 'Supported local women in securing financial independence and learning digital/sewing skills.'
    },
    {
      title: 'Project PRAKRITI',
      tag: 'Conservation',
      icon: <FaLeaf />,
      image: 'https://inamigosfoundation.org.in/public/storage/slideshow/1738236201.jpg',
      desc: 'Organizing tree plantation drives, promoting ecological awareness, advocating waste management, and executing local sustainability campaigns.',
      impact: 'Planted hundreds of native saplings and initiated community recycling awareness.'
    },
    {
      title: 'Project VIKAS',
      tag: 'Skill Development',
      icon: <FaBriefcase />,
      image: 'https://inamigosfoundation.org.in/public/storage/settings/1738236437.jpg',
      desc: 'Enhancing student employability through leadership development, professional skill-building bootcamps, resume-writing, and student internship opportunities.',
      impact: 'Equipped college students and young professionals with industry-relevant skills.'
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="text-center section-header">
          <span className="section-subtitle">Our Initiatives</span>
          <h2 className="section-title">Initiatives Driving Positive Change</h2>
          <p className="section-desc">
            We focus on structured programs that target key developmental challenges, providing immediate support and long-term empowerment.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <ProjectCard 
              key={idx}
              title={project.title}
              tag={project.tag}
              icon={project.icon}
              image={project.image}
              desc={project.desc}
              impact={project.impact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
