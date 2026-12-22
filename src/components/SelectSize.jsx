export default function SelectSize({ dispatch }) {
  const styleOption = `text-tx-secondary bg-primary  tracking-[5px]`;
  return (
    <form>
      <label className=" bg-primary px-2 py-2 rounded-lg flex flex-col">
        <span className="text-[10px] font-semibold text-tx-secondary uppercase tracking-[2px]">
          size Board
        </span>
        <select
          className=" text-tx-primary tracking-[2px] hover:opacity-70 hover:cursor-pointer"
          defaultValue={"4*4"}
          onChange={(e) =>
            dispatch({ type: "board-size", payload: e.target.value })
          }
        >
          <option className={`${styleOption}`} value={"3*3"}>
            3×3
          </option>
          <option className={`${styleOption}`} value={"4*3"}>
            4×3
          </option>
          <option className={`${styleOption}`} value={"4*4"}>
            4×4
          </option>
          <option className={`${styleOption}`} value={"5*4"}>
            5×4
          </option>
          <option className={`${styleOption}`} value={"5*5"}>
            5×5
          </option>
          <option className={`${styleOption}`} value={"6*6"}>
            6×6
          </option>
          <option className={`${styleOption}`} value={"7*7"}>
            7×7
          </option>
          <option className={`${styleOption}`} value={"8*8"}>
            8×8
          </option>
          <option className={`${styleOption}`} value={"9*9"}>
            9×9
          </option>
          <option className={`${styleOption}`} value={"10*10"}>
            10×10
          </option>
        </select>
      </label>
    </form>
  );
}
