import { useState,ChangeEvent } from "react"

export const Test = () => {
  const [isChecked, setIsChecked]= useState(false)
const handleOnChange=(e:ChangeEvent<HTMLInputElement>):void=> {
  setIsChecked(e.target.checked)
}
  return(<>
  <div className="div">
    <input
    type="checkbox"
    id="o"
    checked={isChecked}
    onChange={handleOnChange}
    />
    <label>
      {isChecked ? "selected":"not selected"}
    </label>

      </div>
  </>)
}

