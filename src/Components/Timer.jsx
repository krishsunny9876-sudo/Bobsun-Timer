import React, { useState, useEffect } from 'react'
import '../assets/style.css'

export default function Timer({ hour = 0, min = 0, sec = 0, name = '', currentValues, isActives }) {
    const [isActive, setIsActive] = useState(false);
    const [count, setCount] = useState(sec);
    const [countMin, setCountMin] = useState(min);
    const [countHour, setCountHour] = useState(hour);

    const isactive_true = () => {
        if (!name) {
            alert("Please Select or Create a Focus!")
            return;
        }
        setIsActive(true);
        isActives(true);
    }
    const isactive_false = () => {
        if (!name) {
            return;
        }
        setIsActive(false);
        isActives(false);
    }

    useEffect(() => {
        let intervalId;
        if (isActive) {
            intervalId = setInterval(() => {
                setCount((prev) => prev + 1);
            }, 1000);
        }

        return () => clearInterval(intervalId);
    }, [isActive]);

    useEffect(() => {
        if (count === 60) {
            setCount(0);
            setCountMin((prev) => prev + 1)
        }
    }, [count])

    useEffect(() => {
        if (countMin === 60) {
            setCountMin(0);
            setCountHour((prev) => prev + 1)
        }
    }, [countMin])

    useEffect(() => {
        currentValues({
            sec: count,
            min: countMin,
            hour: countHour
        })
    }, [count, countMin, countHour])

    useEffect(() => {
        if (name) {
            setCount(sec);
            setCountMin(min);
            setCountHour(hour);
        }
        else {
            setCount(0);
            setCountMin(0);
            setCountHour(0);
        }
    }, [name])

    const Reset = () => {
        if (isActive) return;
        setCount(0);
        setCountMin(0);
        setCountHour(0);
    }

    return (
        <div>
            <h1>{name ? name : "No Task"}</h1>
            <h2>{countHour < 10 ? `0${countHour}` : countHour}:{countMin < 10 ? `0${countMin}` : countMin}:{count < 10 ? `0${count}` : count}</h2>
            <button className="btn" onClick={isactive_true}>Start</button>
            <button className="btn" onClick={isactive_false}>Stop</button>
            <button className="btn" onClick={Reset}>Reset</button>
        </div>
    )
}
