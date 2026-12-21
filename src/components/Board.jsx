export default function Board({ boardNumbers, boardSize: { col, row } }) {
  // console.log(col, row);
  // console.log(boardNumbers);

  return (
    <div
      className={`bg-secondary grid  gap-2 max-w-full min-w-90  p-5 mx-auto text-gray-500 rounded-md`}
      style={{
        gridTemplateColumns: `repeat(${col}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${row}, minmax(0, 1fr))`,
      }}
    >
      {boardNumbers.map((el, i) => (
        <div
          key={i}
          id="1"
          className={`${
            el === 0
              ? "bg-white"
              : el === 2
                ? "bg-tile-2"
                : el === 4
                  ? "bg-tile-4"
                  : el === 8
                    ? "bg-tile-8"
                    : el === 16
                      ? "bg-tile-16"
                      : el === 32
                        ? "bg-tile-32"
                        : el === 64
                          ? "bg-tile-64"
                          : el === 128
                            ? "bg-tile-128"
                            : el === 256
                              ? "bg-tile-256"
                              : el === 512
                                ? "bg-tile-512"
                                : el === 1024
                                  ? "bg-tile-1024"
                                  : el === 2048
                                    ? "bg-tile-2048"
                                    : "bg-red"
          } flex items-center justify-center text-2xl  aspect-square font-extrabold rounded-sm  `}
        >
          {el ? el : ""}
        </div>
      ))}
    </div>
  );
}
