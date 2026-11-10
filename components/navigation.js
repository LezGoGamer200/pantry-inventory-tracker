export default function Nav() {
  return (
    <header>
      <div className="flex items-center gap-2">
        {/* img */}
        <div className="h-[40px] w-[40px] rounded-full overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src={null}
            alt={"Jhon"}
            referrerPolicy="no-referrer"
          />
        </div>

        {/*name*/}
        <small>Hi, {"Jhon"}</small>
      </div>
    </header>
  );
}
