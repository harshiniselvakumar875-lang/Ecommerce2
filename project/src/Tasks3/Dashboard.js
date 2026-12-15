
import React, { useState, useEffect } from "react";
import Render from "./Render";
import { Box } from "@mui/material";

function Employee({ name, count }) {
  return (
    <div>
      <h3>Employee Details</h3>
      <p>Name: {name}</p>
      <p>Tasks Completed: {count}</p>
    </div>
  );
}

function Profile({ name, count }) {
  return <Employee name={name} count={count} />;
}

function Dashboard() {
  const [name, setName] = useState("Harshini");
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Task updated!");
  }, [count]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Employee Dashboard</h2>
<Box
      sx={{
        width: 200,
        height: 200,
        margin:5,
        padding: 2,
        border:"3px solid black",
        borderRadius: 3
      }}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
<br/><br/>
      <button onClick={() => setCount(count + 1)}>
        Complete Task
      </button>

      <Profile name={name} count={count} />
      </Box>
      <Render/>
      
    </div>
  );
}

export default Dashboard;
