

function ClassTest(props) {
  return (
    <div className="flex flex-col justify-center gap-2 shadow-sm h-[300px] w-[400px]  bg-gray-200 flex items-center rounded-[15px] p-4">
      <img src={props.image} alt="sample" className="w-full max-h-[200px] justify-start rounded-lg"/>
      <h1 className='font-sans font-bold'>{props.title}</h1>
    </div>
  );
}

export default ClassTest;
