import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div id='right' className='h-full  w-2/3 flex overflow-x-auto flex-nowrap gap-10 p-6 rounded-4xl'>
      {props.users.map(function(elem, idx){
        return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro} />
      })}

      
    </div>
  )
}

export default Rightcontent
