const ProfileCard = ({
    name,
    role,
    image,
    skills,
    isAvailable,
    location,
    experience
}) => {
    return(
        <div className="relative bg-linear-to-br from-gray-500 via-gray-800 to-black/80 p-6 transition-all duration-500 hover:--translate-y-2 hover:shadow-2x1">
            <div className="z-10 relative">
                <div className="flex justify-center">
                    <img src={image} alt={name}  className="h-40 w-40
                    rounded-full object-cover shadow-lg border-2  border-cyan-500"/>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">{name}</h2>
                    <p className="mt-1 text-sm font-medium text-cyan-300">{role}</p>
                </div>
                <div className="mt-t text-lg text-white">
                    <p>
                        <span className="font-medium">{location}</span>
                        <span className="font-medium ml-8">{experience} Years of Experience</span>
                    </p>
                </div>
                <div>
                    {skills.map((skills, index) => (
                    <span key={index} className="bg-cyan-500/10
                    rounded-full border-cyan-500/40 px-3 py-1 
                    text-xs font-semibold text-cyan-200">
                        {skills}
                    </span>
                    ))}
                </div>
                <div className="mt-6 flex items-center
                justify-between">
                    <span className={`rounded-full px-4 py-2 text-xs font-bold ${isAvailable ? "bg-green-500/40 text-green-300 border border-green-800/40" : "bg-red-500/20 border border-red-500/40 text-red-300"}`}>
                        {isAvailable ? "Available" : "Busy"}
                    </span>
                    <button className="bg-cyan-500 px-4 py-2 text-xs rounded-xl font-semibold transition duration-300 hover:bg-cyan-800 hover:text-cyan-200">View Profile</button>
                </div>
            </div>
        </div>
    )
}

export default ProfileCard;