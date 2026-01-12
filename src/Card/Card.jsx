import Avatar from "../Avatar/Avatar";
import Intro from "../Intro/Intro";
import SkillSet from "../SkillSet/SkillSet";

function Card() {
  return (
    <> 
      <section className="flex justify-center ">
        <div className="border-2 w-87.5 pb-50 flex flex-col">
        <Avatar />
        <Intro />
        <SkillSet />
        </div>
      </section>
    </>
  );
}

export default Card;
