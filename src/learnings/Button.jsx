import { useState } from "react";

function Button() {
    const [count,setCount] = useState(0);
    const addButton = () => setCount(count+1);
    const subButton = () => setCount(count-1);
    const resetButton = () => setCount((count > 0 || count < 0) ? 0 : count);
    return(
        < >
            <p id="value" className="text-[23px]"><b>{count}</b></p>
            <button onClick={addButton} className="bg-gray-200 p-2 w-20 h-10 rounded-[15px] shadow-sm cursor-pointer hover:bg-gray-500">+</button>
            <button onClick={resetButton} className="bg-gray-200 p-2 w-20 h-10 rounded-[15px] shadow-sm cursor-pointer hover:bg-gray-500">Reset</button>
            <button onClick={subButton} className="bg-gray-200 p-2 w-20 h-10 rounded-[15px] shadow-sm cursor-pointer hover:bg-gray-500">-</button>
        </>
       
    );
}

export default Button;