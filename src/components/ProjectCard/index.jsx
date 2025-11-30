const ProjectCard = ({title, picture, company, description, tools, link}) => (
    <div className="bg-[#2A2A2A] p-4 rounded-lg hover:shadow-lg hover:scale-105 transition-transform">
      <img
        src={picture}
        alt={title}
        className="w-full h-40 object-cover mb-4 rounded bg-gray-700"
      />
      <h4 className="text-white font-semibold">{title}</h4>
      {company && <p className="text-[#A0A0A0] text-xs">Company: {company}</p>}
      <p className="text-[#A0A0A0] text-sm mt-2">{description}</p>

      {tools && tools.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span
              key={tool}
              className="text-xs text-[#A0A0A0] bg-white/5 px-2 py-1 rounded"
            >
              {tool}
            </span>
          ))}
        </div>
      )}

      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block px-4 py-2 bg-[#00C2FF] text-black rounded hover:bg-[#009AD9]"
      >
        See More
      </a>
    </div>
  )
export default ProjectCard;
