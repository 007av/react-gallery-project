import React from 'react'

function Cards(props) {

    console.log(props);
    
  return (
    <div>

      <a href={props.elem.url} target="_blank">
            <div className=" w-67 h-60 overflow-hidden rounded-xl bg-amber-50 object-cover">
              <img
                className="h-full w-full object-cove  "
                src={props.elem.download_url}
                alt=""
              />
            </div>
            <h2 className=" font-bold text-lg">{props.elem.author}</h2>
          </a>
    </div>
  )
}

export default Cards
