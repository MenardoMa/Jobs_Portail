import React from 'react'

const Links = ({path, label, clasName}) => {
  return (
    <a href={path} className={clasName}>{label}</a> 
  )
}

export default Links
