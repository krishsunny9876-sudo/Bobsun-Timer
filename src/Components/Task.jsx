import React, { useEffect, useState } from 'react'
import '../assets/style.css'

export default function Task({ name, setValues, setCurrent, currents, currentValues, isActives, removeElement }) {
    const [count, setCount] = useState(
        localStorage.getItem(name)
            ? JSON.parse(localStorage.getItem(name)).sec
            : 0
    );
    const [countMin, setCountMin] = useState(
        localStorage.getItem(name)
            ? JSON.parse(localStorage.getItem(name)).min
            : 0
    );
    const [countHour, setCountHour] = useState(
        localStorage.getItem(name)
            ? JSON.parse(localStorage.getItem(name)).hour
            : 0
    );
    const setValue = () => {
        if (isActives) {
            alert("Please Stop The Timer First!");
            return;
        }
        setValues({
            hour: countHour,
            min: countMin,
            sec: count
        })
        setCurrent(name)
    }

    useEffect(() => {
        if (currents === name) {
            setCount(currentValues.sec)
            setCountMin(currentValues.min)
            setCountHour(currentValues.hour)
        }
    }, [currentValues.sec, currentValues.min, currentValues.hour])

    useEffect(() => {
        localStorage.setItem(name, JSON.stringify({
            sec: count,
            min: countMin,
            hour: countHour
        }))
    }, [count, countMin, countHour])

    const deleteElement = () => {
        if (isActives) {
            alert("Please Stop The Timer First!");
            return;
        }
        if (currents === name) { setCurrent('') };
        localStorage.removeItem(name);
        removeElement(name);
    }

    return (
        <>
            <div className='task_card' >
                <div onClick={setValue} style={{ width: "70%", cursor: "pointer" }}>
                    <p>{name}</p>
                    <h5>{countHour < 10 ? `0${countHour}` : countHour}:{countMin < 10 ? `0${countMin}` : countMin}:{count < 10 ? `0${count}` : count}</h5>
                </div>
                <button style={{ zIndex: "2" }} className='btn btn3' onClick={deleteElement}>Delete</button>
            </div>
        </>
    )
}
