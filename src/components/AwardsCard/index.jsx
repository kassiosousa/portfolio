const AwardsCard = ({ awardImg, title, project, description }) => (
  <div className="bg-[#2A2A2A] p-4 rounded-md shadow text-white flex flex-col items-center justify-center text-center">
    <div className="text-3xl font-bold text-[#00C2FF]"><img src={awardImg} /></div>
    <div className="text-[16pt] md:text-[12pt] text-[#A0A0A0] mt-2">{title}</div>
    <div className="text-[16pt] md:text-[12pt] text-[#A0A0A0] mt-2">Project: {project}</div>
    <div className="text-[8pt] md:text-[10pt] text-[#A0A0A0] mt-2">{description}</div>
  </div>
);

export default AwardsCard;