
const Profile = ({colspan}) => {
  return (
    <div className={`col-span-${colspan}`}>
        <img src="/profile.jpg" alt="Kassio" className="w-64 h-64 rounded-lg object-cover" />
    </div>
  );
};

export default Profile;
