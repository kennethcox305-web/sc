import { useState } from "react"

function Form(props){
  //my form component
 // function handleSubmit(event){
 //   event.preventDefault()
  //  alert("submitted")
 // }
 const[Name, setName] = useState("")
 const [URL, setURL] = useState("")

 let handleSubmit = (event) => {
    event.preventDefault()
   // alert('submitted from arrow function!')
    if(Name === "" || URL === ""){
        alert("Name and URL are required!")
    } else{
        console.log(Name,URL)
        props.onNewSubmit({Name,URL})
        setName("")
        setURL("")
    }
    console.log(Name)
 }
 let handleNameChange = (event) => {
    setName(event.target.value)
 }
 let handleURLChange = (event) => {
    setURL(event.target.value)
 }
  return(
   <form onSubmit={handleSubmit}> 
    <label form ="linkName">Link Name</label> 
    <input type="text" Name="linkName" onChange={handleNameChange}value = {Name}/>
     <br/>
    <label form ="linkURL">Link URL</label> 
    <input type="text" Name="linkURL"onChange={handleURLChange} value ={URL}/>

    <br/>
   <br/>

    <input type="submit" disabled={Name  === "" || URL === ""}/> 
   </form>

  )
}

export default Form