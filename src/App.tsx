import MemberCard from './Memberlist'
import './App.css'

const App = () => {
  const members = [
    {
      name:"Jyra Lhe B. Balong",
      course: "BSIT",
      status: "Active",
      email: "20256525@s.ubaguio.edu",
      phone: "09123456789",
      activities: ["Orientation", "Seminar", "Volunteer"]
    },
    {
      name:"Anjille Mae B. Uligan",
      course: "BSN",
      status: "Active",
      email: "20246525@s.ubaguio.edu",
      phone: "09235432467",
      activities: ["Webinar", "Hospital Duty", "Volunteer"]
    },
    {
      name:"Ivy Louise B. Ablao",
      course: "BSN",
      status: "Active",
      email: "20246525@s.ubaguio.edu",
      phone: "09561289892",
      activities: ["Orientation", "Hospital Duty", "Volunteer"]
    }
  ]
  return (
    <>
      <h1>University Club Member Dashboard</h1>

      <section>
        <h2>Member List </h2>

        <table>
          <tr>
            <td>
            {members.map((member, index) => (
          <MemberCard
          key = {index}
          name = {member.name}
          course = {member.course}
          status = {member.status}
          email = {member.email}
          phone = {member.phone}
          activities={member.activities}
          />
        ))}
            </td>
          </tr>
        </table>
        
        
      </section>
      
    </>
  )
}

export default App
