const SkillsCard = ({ icon: Icon, label }) => (
  <div className="bg-[#2A2A2A] p-4 rounded-md shadow text-white flex flex-col items-center justify-center text-center">
    <div className="text-3xl font-bold text-[#00C2FF]"><Icon size={40} /></div>
    <div className="text-[8pt] md:text-[10pt] text-[#A0A0A0] mt-2">{label}</div>
  </div>
);

export default SkillsCard;