import boy from "../assets/boy.png";

function Avatar() {
  return (
    <figure>
      <img src={boy} />
      <figcaption className="text-3xl font-bold p-7 pt-5 ">John Doe</figcaption>
    </figure>
  );
}

export default Avatar;
