export default function SelectSize({ dispatch }) {
  return (
    <form>
      <label className=" bg-[#d557cb] px-2 py-2 rounded-md">
        <span className="text-xs font-bold">size Board</span>
        <select
          className="bg-[#dab1d6] ml-2 rounded-sm"
          defaultValue={"4*4"}
          onChange={(e) =>
            dispatch({ type: "board-size", payload: e.target.value })
          }
        >
          <option value={"3*3"}>3×3</option>
          <option value={"4*3"}>4×3</option>
          <option value={"4*4"}>4×4</option>
          <option value={"5*4"}>5×4</option>
          <option value={"5*5"}>5×5</option>
          <option value={"6*6"}>6×6</option>
          <option value={"7*7"}>7×7</option>
          <option value={"8*8"}>8×8</option>
          <option value={"9*9"}>9×9</option>
          <option value={"10*10"}>10×10</option>
        </select>
      </label>
    </form>
  );
}
