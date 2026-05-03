import { useEffect, useRef, useState } from "react"
import Timer from "./Components/Timer"
import Task from "./Components/Task"
import './assets/style.css'

function App() {
  const [focuses, setFocuses] = useState([])
  const [values, setValues] = useState({})
  const [currentValues, setCurrentValues] = useState({})
  const [current, setCurrent] = useState('')
  const new_focusValue = useRef()
  const [isActive, setIsActive] = useState(false);
  const [existingData, setExistingData] = useState(() => {
    const data = JSON.parse(localStorage.getItem("Focuses"));
    return Array.isArray(data) ? data : [];
  });

  const addFocus = () => {
    if (new_focusValue.current?.value.trim() === '') {
      new_focusValue.current.value = ''
      return;
    }
    if (focuses.includes(new_focusValue.current.value)) {
      alert("Name is Already There! Please Give another")
      new_focusValue.current.value = ''
      return;
    }
    setFocuses(focuses.concat([
      new_focusValue.current.value
    ]))


    setExistingData([
      ...existingData,
      new_focusValue.current.value
    ]);

    new_focusValue.current.value = ''
  }

  const delete_Focus = (name) => {
    const index = existingData.indexOf(name);

    if (index > -1) {
      setExistingData(
        existingData.filter((item) => item !== name)
      );
    }
  }

  useEffect(() => {
    localStorage.setItem(
      "Focuses",
      JSON.stringify(existingData)
    );
  }, [existingData]);

  return (
    <>
      <div className="main_card">
        <Timer
          name={current}
          hour={values.hour}
          min={values.min}
          sec={values.sec}
          currentValues={setCurrentValues}
          isActives={setIsActive} />

        <input type="text"
          placeholder="Task Name"
          ref={new_focusValue} />

        <button className="btn btn2" onClick={addFocus}>Add Focus</button>
        <div className={existingData.length > 0 ? 'tasksArea' : 'nonVisible'}>
          <h3 style={{ color: "black" }}>Tasks :</h3>
          {existingData.map((name) => {
            return (<Task
              key={name}
              name={name}
              setValues={setValues}
              setCurrent={setCurrent}
              currents={current}
              currentValues={currentValues}
              isActives={isActive}
              removeElement={delete_Focus}
            />)
          }
          )}
        </div>
      </div>
    </>
  )
}

export default App
