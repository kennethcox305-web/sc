// TODO Form,Table,some js to push data from the form to the table

import './App.css'

import Table from './components/Table'

import Form from './components/Form'
import {useState} from 'react'

function App(){//Capitalize components name

  // all components have to return some JSX - that's it

 const [favLinks, setFavlinks] =  useState ([])

  let handleNewSubmission = (data) =>{  
    setFavlinks([...favLinks,data])

  }
  return(
    <div>
       <h1 className="testClass"> Submit your fav links!</h1> 
  
        <Form onNewSubmit= {handleNewSubmission}/>
        
        <Table links={favLinks}/>
  </div> 
  )
}

export default App

