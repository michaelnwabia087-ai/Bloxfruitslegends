import Profile1 from "../assets/images/UI Goku.jpeg"
import Profile2 from "../assets/images/naruto.avif"
import Profile3 from "../assets/images/gojo.jpg"
import ProfileCard from "../ProfileCard"
function Profile() {
  const profiles = [
    {
      name: "Goku Kakarot",
     role: "Work Dev",
     image: Profile1,
     skills: ["Reading","Piano","Baking","Aura Farming"],
     isAvailable: false,
     location: "United States,Chickago,39 Hamburgs",
     experience: 6.5 
    },
    {
      name: "Naruto Uzomaki",
     role: "Work Dev",
     image: Profile2,
     skills: ["Boxin","PetCare","Fire Fighter","Aura Farming"],
     isAvailable: false,
     location: "Hidden Leaf Village",
     experience: 22  
    },
    {
      name: "Rymen Sukuna",
     role: "Work Dev",
     image: Profile3,
     skills: ["Beating gojo","Teroricsm","Detective5","Aura Farming"],
     isAvailable: false,
     location: "China,Shibuya,Homeless",
     experience: 6.5 
    }
  ]

  return (
    <div className="min-h-screen bg-black px-6  py-14">
      <div className="text-center mb-14 max-w-3xl mx-auto">
        <h1 className="text-white text-5xl font-extrabold">Mikdev</h1>
        <p>Here are experience developers ready to work</p>
      </div>
      <div className="grid mx-auto max-w-7xl gap-8 sm:grid-colo-2 lg:grid-cols-3">
        {profiles.map((profile,index) => (
          <ProfileCard key={index} {...profile} />
        ))}
      </div>
    </div>
  )
}

export default Profile
