import React from 'react'
import '../App.css';

const Genaratetestlink = () => {
  return (
    <div className='genaratetestlink'>
        <h1>Generate Test Link Page</h1>
        
        {/* New container for the input and button */}
        <div className='link-controls'> 
            <input type="text" value={"http://www.candorworks.com/UUID"} readOnly /> 
            <button>Copy</button>
        </div>

    </div>
  )
}

export default Genaratetestlink