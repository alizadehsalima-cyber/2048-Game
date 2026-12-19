export default function Board({ boardNumbers }) {
  return (
    <div className="bg-amber-200 grid grid-cols-4 grid-rows-4 gap-2 w-full aspect-square max-w-90 max-h-90 p-5 mx-auto">
      {boardNumbers.map((el, i) => (
        <div
          key={i}
          id="1"
          className={`bg-white flex items-center justify-center text-2xl font-extrabold `}
        >
          {el ? el : ""}
        </div>
      ))}
    </div>
  );
}
