import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import { DiAws, DiBitbucket, DiBootstrap, DiCodeigniter, DiDocker, DiGit, DiLaravel, DiMysql, DiNodejs, DiPhp, DiReact, DiUnitySmall } from "react-icons/di";

import Profile from '../components/Profile';
import SkillsCard from "../components/SkillsCard";

function HomePage() {
  return (
      <main className="flex-1 p-6">
        <section className="grid grid-row-2 md:grid-cols-4 pt-10 md:pt-0 items-center gap-4">
          <Profile colspan="1" />
          <div className="col-span-3">
            <h1 className="text-4xl font-bold text-white">Kassio Sousa</h1>
            <h2 className="text-xl text-[#00C2FF]">Software Engineer</h2>
            <p className="mt-2 text-[#A0A0A0]">Fullstack + Game Developer 🚀</p>
            <p className="my-2">Full-stack software engineer with 10 years of experience working on high-availability solutions and web systems. Skilled in backend technologies such as PHP and NodeJs with adicional experience in frontend and databases. I am looking for a role where I can help improve code quality and make a significant impact through code, which is the main reason for my work. I love traveling and meeting people from new cultures.</p>
            <p>
              <a href="http://br.linkedin.com/in/kassiosousa" target="_blank" className="px-5 py-2 mr-2 bg-[#FF4081] text-white rounded-md hover:bg-[#D7366A]">
                Linkedin
              </a>
              <a href="http://github.com/kassiosousa/" target="_blank" className="my-8 px-5 py-2 bg-[#FF4081] text-white rounded-md hover:bg-[#D7366A]">
                GitHub
              </a>
            </p>
          </div>
        </section>

        <section className="grid grid-cols-4 lg:grid-cols-12 gap-4 mt-10 items-center text-center">
          <SkillsCard icon={DiPhp} label="PHP" />
          <SkillsCard icon={DiNodejs} label="NodeJS" />
          <SkillsCard icon={DiReact} label="ReactJS" />
          <SkillsCard icon={DiMysql} label="MySQL" />
          <SkillsCard icon={DiDocker} label="Docker" />
          <SkillsCard icon={DiLaravel} label="Laravel" />
          <SkillsCard icon={DiCodeigniter} label="CodeIgniter" />
          <SkillsCard icon={DiGit} label="Git" />
          <SkillsCard icon={DiBitbucket} label="BitBucket" />
          <SkillsCard icon={DiAws} label="AWS" />
          <SkillsCard icon={DiUnitySmall} label="Unity" />
          <SkillsCard icon={DiBootstrap} label="Bootstrap" />
        </section>

        <section id="projects" className="mt-4">
          <h3 className="text-2xl font-semibold text-white mb-6">Projects</h3>
          <p className="text-[#A0A0A0] mb-6">e
            Here you will find some of the personal and clients projects that I've worked or created
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            <ProjectCard 
              title="JOBS - Job Board Platform"
              picture="/portfolio/jobs.png"
              company="Solides"
              description="
                A job board platform that connects employers with potential candidates, 
                streamlining the hiring process and enhancing recruitment efficiency.
                I've worked on developing key features, optimizing performance, and ensuring a seamless user experience
                in frontend, backend, devops and database management. Also, I collaborated closely with cross-functional 
                teams to deliver a robust and scalable solution that meets the needs of both employers and job seekers.
              "
              tools={["PHP", "ReactJS", "NodeJS", "MySQL", "Docker", "AWS", "CodeIgniter", "NestJS", "NextJS"]}
              link="https://vagas.solides.com.br"
            />
            <ProjectCard 
              title="STED - Selective Management System"
              picture="/portfolio/sted.png"
              company="STED - UFMA"
              description="
                A comprehensive selective management system designed to streamline the application and selection 
                process for various academic programs.
                I was the creator and responsible for developing and maintaining the backend, frontend and databases 
                components, ensuring a user-friendly interface and robust functionality. 
                Additionally, I implemented features such as application tracking, document management, and 
                communication tools to enhance the overall user experience for both applicants and administrators.
                I also have managed a team of developers to ensure the successful delivery and continuous improvement of the platform.
              "
              tools={["PHP", "CodeIgniter", "Mysql", "Git", "Docker"]}
              link="https://seletivos.dted.ufma.br/"
            />
            <ProjectCard
              title="AccessMule - Access & Password Management"
              picture="https://www.accessmule.com/images/illustrations/webp/top_01.webp"
              company="Mosyle"
              description="
                An integrated access and password management platform built for small and medium-sized businesses.
                Centralizes employee permissions, automates onboarding/offboarding workflows, and enforces role-based
                access control with zero-knowledge password management, audit trails, and integrations with Google
                Workspace and Microsoft Azure AD.
              "
              tools={["PHP", "ReactJS", "MySQL"]}
              link="https://www.accessmule.com"
            />
            <ProjectCard
              title="OPS - Game Studio Site and Management Platform"
              picture="/portfolio/ops.png"
              company="OPS Game Studio"
              description="
                Developed a dynamic website and management platform for OPS Game Studio, a company specializing in game development.
                I was responsible for creating the backend and frontend components, ensuring a seamless user experience 
                and efficient management of studio operations. 
                The platform includes features such as project tracking, team collaboration tools, and client management functionalities.
                Additionally, I implemented responsive design principles to ensure optimal performance across various devices.
              "
              tools={["PHP", "Vite", "Laravel", "Mysql", "Git", "Docker"]}
              link="https://opsgamestudio.com"
            />
          </div>
        </section>
      </main>
  );
}

export default HomePage;
