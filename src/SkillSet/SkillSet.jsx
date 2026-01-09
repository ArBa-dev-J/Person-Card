function SkillSet() {
  return (
    <>
      <section className="flex flex-row flex-wrap justify-center w-[350px] gap-1.5">
        <div className="bg-blue-600 w-[100px] rounded-[3px]">
          <p className="text-[12px]">HTML - CSS</p>
        </div>
        <div className="bg-yellow-300 w-[100px] rounded-[3px]">
          <p className="text-[12px]">JavaScript</p>
        </div>
        <div className="bg-green-300 w-[100px] rounded-[3px]">
          <p className="text-[12px] ">Web Design</p>
        </div>
        <div className="bg-orange-700 w-[115px] rounded-[3px]">
          <p className="text-[12px] ">Git and GitHub</p>
        </div>
        <div className="bg-blue-200 w-[100px] rounded-[3px]">
          <p className="text-[12px] ">React</p>
        </div>
        <div className="bg-orange-500 w-[100px] rounded-[3px]">
            <p className="text-[12px]">Svelte</p>
        </div>
      </section>
    </>
  );
}

export default SkillSet;
