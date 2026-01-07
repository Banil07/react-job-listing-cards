import React from 'react'

const Card = ({data}) => {
    const {
        company,
        title,
        designation,
        position_type,
        salary_usd,
        location,
        image
    } = data
  return (
    <div className='h-83 w-full bg-white rounded-2xl'>
      <div className="flex justify-between align-middle px-5 py-5">
        <img className='h-9 w-11 rounded-xl bg-gray-200 ' src={image} alt="" />
        <button className='px-2 py-1 bg-gray-400 rounded-sm font-bold'>Save</button>
      </div>

      <div className=''>
        <h3 className='text-xl font-bold px-3'>{company} <span className='text-sm font-light '>5days ago</span></h3>
        <h1 className='font-bold text-2xl mt-2 px-3'>{designation}</h1>
        <div>
            <button className='p-2 bg-gray-200 rounded-sm mt-2 ml-3 font-semibold '>{position_type}</button>
        </div>

        <div className='flex justify-between px-4 py-14'>
            <div>
                <h2 className='text-xl font-semibold'>{salary_usd}</h2>
                <h6 className='text-sml font-normal'>{location}</h6>
            </div>
            <button className='bg-black rounded-xl text-white p-3 mt-3'>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default Card
