// import React from 'react'

const Panel = ({children, title}) => { // title -> prop, children -> it a prop inside another prop
  return (
    <div>
        <section>
            {title}
        </section>
        {children}
    </div>
  )
}

export default Panel