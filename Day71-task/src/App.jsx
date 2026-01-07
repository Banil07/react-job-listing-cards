import React from 'react'
import Card from './component/Card'

const App = () => {
  const arr =  [
    {
      "company": "Amazon",
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAJchkxkSjXdHr439EOSZEH9YYPZb-6QF9gQ&s", 
      "title": "Amazon",
      "designation": "Software Development Engineer",
      "position_type": "Full Time",
      "salary_usd": 130000,
      "location": "Seattle, USA"
    },
    {
      "company": "Google",
      "image": "https://img.freepik.com/premium-vector/google-logo_1273375-1572.jpg?semt=ais_hybrid&w=740&q=80",
      "title": "Google",
      "designation": "Product Manager",
      "position_type": "Full Time",
      "salary_usd": 150000,
      "location": "Mountain View, USA"
    },
    {
      "company": "Apple",
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiNuvdA60X9tQmlPWSA2qd2ZojccIVAes_HA&s",
      "title": "Apple",
      "designation": "UX/UI Designer",
      "position_type": "Full Time",
      "salary_usd": 140000,
      "location": "Cupertino, USA"
    },
    {
      "company": "Microsoft",
      "image": "https://cdn.dribbble.com/userupload/29828185/file/original-5bcab5b55efba8f8486479f1d72a3106.png",
      "title": "Microsoft",
      "designation": "Cloud Solutions Architect",
      "position_type": "Full Time",
      "salary_usd": 145000,
      "location": "Redmond, USA"
    },
    {
      "company": "Meta",
      "image": "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
      "title": "Meta",
      "designation": "Data Scientist",
      "position_type": "Full Time",
      "salary_usd": 150000,
      "location": "Menlo Park, USA"
    },
    {
      "company": "IBM",
      "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThYMSEJH72n_HL6ee0zey6l1-bOU6wW8yEmg&s",
      "title": "IBM",
      "designation": "Technical Support Engineer",
      "position_type": "Part Time",
      "salary_usd": 70000,
      "location": "Armonk, USA"
    }
  ]

  return (
    <div className='h-full w-full bg-black grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-1'>
      {arr.map(function(elem){
        return <Card key={elem.company} data={elem}/>
      })}
    </div>
  )
}

export default App
