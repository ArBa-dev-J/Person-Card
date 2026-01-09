import Avatar from "../Avatar/Avatar";
import Intro from "../Intro/Intro";
import SkillSet from "../SkillSet/SkillSet";

function Card() {
  return (
    <>
      <section className="border-2 w-87.5 pb-50 flex flex-col relative left-250">
        <Avatar />
        <Intro />
        <SkillSet />
      </section>
    </>
  );
}

export default Card;
