
import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";

function Render () {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Waiting...");

  useEffect(() => {
    setMessage("Component Updated!");
    console.log("useEffect executed");
  }, [count]);

  return (
    <div>
          <Box
      sx={{
        width: 200,
        height: 200,
        margin:5,
        padding: 2,
        border:"3px solid black",
        borderRadius: 3,
        
      }}>
      <h1>Re-render</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
<br/>
      <h3>{message}</h3>
</Box>
    </div>
  );
}

export default Render;
