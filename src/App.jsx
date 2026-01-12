import React, { useEffect, useState } from "react";
import axios from "axios";
import Cards from "./components/Cards";

const App = () => {
  const [userdata, setuserData] = useState([]);

  const [index, setindex] = useState(1);

  const getData = async () => {
    var response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );

    setuserData(response.data);
  };

  useEffect(function () {
    getData();
  },[index]);

  let printData = <h3 className=" text-gray-300 text-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading....</h3>;

  if (userdata.length > 0) {
    printData = userdata.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Cards elem={elem}/>
        </div>
      );
    });
  }

  return (
    <div className=" bg-black overflow-auto p-5 text-white h-screen">
      
      <div className=" flex flex-wrap h-[90%] gap-7">{printData}

      </div>

      <div className=" flex justify-center gap-5 items-center p-4">
        <button
        style={{opacity:index === 1 ? 0.5:1}}
          className=" bg-amber-500 cursor-pointer active:scale-95 px-4 py-2 text-black font-semibold rounded"
          onClick={() => {
            if (index > 1) {
              setindex(index - 1);
              setuserData([])
            }
          }}
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          className=" bg-amber-500 px-4 py-2 cursor-pointer active:scale-95 text-black font-semibold rounded"
          onClick={() => {
            setindex(index + 1);
            setuserData([])
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
