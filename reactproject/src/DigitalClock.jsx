import { useState } from "react";
import "/src/style.css";

const DigitalClock = () => {
  const digital = new Date().toLocaleTimeString();
  const [time, setTime] = useState(digital);

  function update() {
    const digital = new Date().toLocaleTimeString();
    setTime(digital);
  }

  setInterval(() => {
    update();
  }, 1000);

  return (
    <>
      <div className="digitals">
        <h1>Digital Clock</h1>
        <h1>{time}</h1>
      </div>
    </>
  );
};

export default DigitalClock;
