function SkillSet() {
  return (
    <>
      <section className="flex flex-row flex-wrap justify-start relative left-5 w-[350px] gap-1.5 pt-5">
        <div className="bg-blue-600 w-[90px] rounded-[3px]">
          <p className="text-[12px] pl-3">HTML - CSS</p>
        </div>
        <div className="bg-yellow-300 w-[90px] rounded-[3px]">
          <p className="text-[12px] pl-3">JavaScript</p>
        </div>
        <div className="bg-green-300 w-[90px] rounded-[3px]">
          <p className="text-[12px] pl-3 ">Web Design</p>
        </div>
        <div className="bg-orange-700 w-[115px] rounded-[3px]">
          <p className="text-[12px] pl-3">Git and GitHub</p>
        </div>
        <div className="bg-blue-200 w-[90px] rounded-[3px]">
          <p className="text-[12px] pl-3">React</p>
        </div>
        <div className="bg-orange-500 w-[90px] rounded-[3px]">
            <p className="text-[12px] pl-3">Svelte</p>
        </div>
      </section>
    </>
  );
}

export default SkillSet;
