import React, { useState } from "react";


function Student(props) {

    const [name,setName] = useState("geust");

    function handleName(event){
        setName(event.target.value);
    }

    return(
        <div className="flex flex-col w-55 h-55  p-5 shadow-sm rounded-[15px] bg-gray-300">

            <input value={name} type="text" onChange={handleName} className="p-2 bg-gray-200"></input>
            <div>
                <label>Name :</label>
                <h2 className="inline-block ml-2">{name}</h2>
            </div>
            <div>
                <label>Age :</label>
                <h2 className="inline-block ml-2">{props.age}</h2>
            </div>
            <div>
                <label>Are you a student :</label>
                <h2 className="inline-block ml-2">{props.isStudent ? "yes" : "No"}</h2>
            </div>
        </div>
    );
}

export default Student;