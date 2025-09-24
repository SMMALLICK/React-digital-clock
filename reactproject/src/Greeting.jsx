import { useState } from "react";
import "/src/style.css";

function Greeting() {
  let data = new Date();
  let currntTime = data.toLocaleTimeString();
  const [time, setTime] = useState(currntTime);

  setInterval(() => {
    let data = new Date();
    let currntTime = data.toLocaleTimeString();
    setTime(currntTime);
  }, 1000);

  let hour = data.getHours();
  let msg;

  if (hour >= 5 && hour <= 12) {
    msg = "Good Morning";
  }
  if (hour >= 13 && hour <= 18) {
    msg = "Good Afternoon";
  }
  if (hour >= 17 && hour <= 23) {
    msg = "Good Night";
  }

  return (
    <>
      <div className="greeting">
        <h1> Greeting Website</h1>
        <h2>{time}</h2>
        <h2>{msg}</h2>
      </div>
    </>
  );
}
export default Greeting;
