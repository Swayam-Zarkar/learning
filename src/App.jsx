import React from 'react'

import Card from './components/Card'
const App = () => {

 const arr= [
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.AfKMLf4rKX7EqOSAVpujIQHaEK?pid=Api&P=0&h=180",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Mountain View, CA"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.7Bav_jYjzS1lIIMe4Dp7NwHaEK?pid=Api&P=0&h=180",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Menlo Park, CA"
  },
  {
    brandLogo: "https://storage.googleapis.com/webdesignledger.pub.network/WDL/maxresdefault.jpg",
    companyName: "Apple",
    datePosted: "8 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Cupertino, CA"
  },
  {
    brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Seattle, WA"
  },
  {
    brandLogo: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "Platform Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$100/hr",
    location: "Los Gatos, CA"
  },
  {
    brandLogo: "https://app.readingwise.com/images/microsoft-logo.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Redmond, WA"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.hSw6MXnBHmkQ4ZqlCCoJoQHaEK?pid=Api&P=0&h=180",
    companyName: "Nvidia",
    datePosted: "6 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Santa Clara, CA"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.zAqniopSixprJzkQvKkSaQHaJj?pid=Api&P=0&h=180",
    companyName: "Tesla",
    datePosted: "9 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Austin, TX"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.5x0bqIWJZ0Q912i6olkDLwHaEK?pid=Api&P=0&h=180",
    companyName: "Oracle",
    datePosted: "8 weeks ago",
    post: "Database Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Austin, TX"
  },
  {
    brandLogo: "https://logodix.com/logo/80061.jpg",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$88/hr",
    location: "San Jose, CA"
  }
];

  return (
    <div className='parent'>

      {arr.map(function(elem)
      {
        return <Card logo={elem.brandLogo} name={elem.companyName} date={elem.datePosted} post={elem.post} 
                     tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
      })}
    </div>
  )
}

export default App