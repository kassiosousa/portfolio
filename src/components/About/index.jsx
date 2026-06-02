import { DiAws, DiBootstrap, DiCodeigniter, DiDocker, DiGit, DiLaravel, DiMysql, DiNodejs, DiPhp, DiReact, DiUnitySmall } from 'react-icons/di';
import Profile from '../Profile';

const About = () => {
  return (
    <section id="about" >
        <Profile pt={14} />

        {/* Sobre */}
        <div className="text-4xl font-bold text-white">Kassio Sousa</div>
        <div className="text-2xl text-gray-100">Software Engineer</div>
        <p className="text-lg text-gray-400">
          Full-stack software engineer with 10 years of experience working on high-availability solutions and web systems.
          Skilled in backend technologies such as PHP and NodeJs with adicional experience in frontend and databases. 
          I am looking for a role where I can help improve code quality and make a significant impact through code, 
          which is the main reason for my work. I love traveling and meeting people from new cultures.
          <br></br>
          Computer Scientist graduated from UFMA and a Specialist in digital games.
          <br></br>
          <div className="my-2 text-xl text-gray-100 font-semibold">Tech Stack:</div>
          <div className="text-3xl flex flex-wrap gap-2 mb-4">
            <DiPhp /><DiReact /><DiNodejs /><DiMysql /><DiDocker /><DiGit /><DiUnitySmall />
            <DiCodeigniter /><DiLaravel /><DiAws /><DiBootstrap />
          </div>
          My passion for game development led me to found Hardcoffee Game Studio in 2015 and Ops Game Studio in 2018, 
          achieving recognition at major industry events such as Big Festival, GameJam+, SbGames and Mega Mage.
          <br></br>
          I develop small commercial projects at my personal studio, <a className="text-blue-400 hover:underline" href="http://hardcoffeestudio.com/" target="_blank" rel="noopener noreferrer">Hardcoffee Studio</a>. I am the executive director at <a className="text-blue-400 hover:underline" href="https://www.amagames.com.br/" target="_blank" rel="noopener noreferrer">AMAGAMES</a> and I am the organizer of the São Luís/MA chapter of the <a className="text-blue-400 hover:underline" href="https://globalgamejam.org/" target="_blank" rel="noopener noreferrer">Global Game Jam</a>, the largest game creation marathon in the world.
        </p>
        <div className="border-b border-gray-400 w-full my-4"></div>

        {/* Trabalho */}
        <h3 className="text-2xl font-semibold text-white-700 pb-3 pt-3">Work</h3>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="https://mosyle.com" target="_blank" rel="noopener noreferrer">Mosyle</a></strong>
          <span className="text-gray-400"> //// </span>
          <span>Senior Full Stack Software Engineer [2026-]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="https://solides.com.br/" target="_blank" rel="noopener noreferrer">Sólides Tecnologia</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Software Engineer [2022-2025]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="https://opsgamestudio.com" target="_blank" rel="noopener noreferrer">OPS Game Studio</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Executive Director [2018-]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="https://portalpadrao.ufma.br/dted" target="_blank" rel="noopener noreferrer">DTED - UFMA</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>System Analist [2017-2022]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="#" target="_blank" rel="noopener noreferrer">Techned</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>C# Developer [2014-2016]</span>
        </p>
        <div className="border-b border-gray-400 w-full my-4"></div>

        {/* Educação */}
        <h3 className="text-2xl font-semibold text-white-700 pb-3 pt-3">Education</h3>
        <p className="text-lg text-gray-100">
          <strong>IFMA</strong>
          <span className="text-gray-400"> //// </span>
          <span>Master's Degree - Computer Science [2026]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong>BAYSWATER</strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Exchange - English Course in Liverpool [2025]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong>UNIFACS</strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Pós Graduação - Desenvolvimento de Jogos Digitais [2018-2020]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong>UFMA</strong>
          <span className="text-gray-400"> //// </span>
          <span>Graduação - Ciência da Computação [2009-2016]</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong>IFMA</strong>
          <span className="text-gray-400"> //// </span>
          <span>Técnico - Eletrotécnica [2005-2008]</span>
        </p>
        <div className="border-b border-gray-400 w-full my-4"></div>

        {/* Projetos */}
        <h3 className="text-2xl font-semibold text-white-700 pb-3 pt-3">Projects</h3>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="Projects" target="_blank" rel="noopener noreferrer">Games</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Game projets i've worked on</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="#" target="_blank" rel="noopener noreferrer">AMAGAMES</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Executive director of Maranhão-Brazil game developers association</span>
        </p>
        <p className="text-lg text-gray-100">
          <strong><a className="text-blue-400 hover:underline" href="#" target="_blank" rel="noopener noreferrer">Reservaí</a></strong> 
          <span className="text-gray-400"> //// </span> 
          <span>Services booking system</span>
        </p>
    </section>
  );
};

export default About;
