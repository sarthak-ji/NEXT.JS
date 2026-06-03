import React from 'react'

const page = async ({ params }) => {
  let {id} = await params;
  return (
    <div>
        <h3>This is the common page with dynamic ID - {id}</h3>
    </div>
  )
}

export default page