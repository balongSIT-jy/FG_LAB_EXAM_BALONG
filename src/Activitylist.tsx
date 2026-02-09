import MemberCard from "./Memberlist";
  
  type MemberProps = {
    activities: string[];
   };

   const ActivityCard = ({
    activities,
   }: MemberProps) => {

    return(
        <>
        <p><strong>Activities: </strong></p>
        <ul>
            {activities.map((activity, index) => (
                <li key={index}>{activity}</li>
            ))}
            </ul>
        </>
    )
   }

   export default ActivityCard;