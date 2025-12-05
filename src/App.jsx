import { useState, useEffect } from 'react'
import Card from "./components/card.jsx"


function App() {
  const cards = [
    {id: 1, title: "Mountains", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", isLiked: false,type: "Nature", price: 12},

    {id: 2, title: "Lake", image: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor", isLiked: false,type: "Nature", price: 20
    
    },
    {id: 3, title: "Forset", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod ", isLiked: false, type: "Nature", price: 15},

    {id: 4, title: "Lake", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod ", isLiked: false, type: "Nature", price: 23},

    {id: 5, title: "Lake", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: 
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod ", isLiked: false, type: "Nature", price: 3},
    
  ]
  const [ selectedValue, setSelectedValue] = useState('');
  const [ card, setCard] = useState(cards);

  function handleSelectorChange(e) {

    setSelectedValue(e.target.value)
  }

  useEffect( () => {
    if(selectedValue == "low-high") {
      setCard(a => 
        [...a.sort((a, b) => a.price - b.price)])
    }

    if(selectedValue == "high-low") {
      setCard(a => 
        [...a.sort((a, b) => b.price - a.price )])
    }

    if(selectedValue == "A-Z") {
      setCard(a => 
        [...a.sort((a, b) => a.title.localeCompare(b.title))])
    }
  }, [selectedValue])

  
  return (
    <>
    <div className="Head">
      <h1>Grid cards</h1>
    </div>
    <div className="wrap">
      <h2>Explore</h2>
      <select name="sort by" id="selector" onChange={handleSelectorChange}>
        <option value="default" >Sort by...</option>
        <option value="low-high">Price Low → High</option>
        <option value="high-low">Price High → Low</option>
        <option value="A-Z">Title A → Z</option>
      </select>
    </div>
    <div className="container">
      {card.map(c => {
        return (
          <Card 
          key = {c.id}
          title = {c.title}
          image = {c.image}
          description = {c.description}
          type = {c.type}
          price = {c.price}
          />
        )
      })}
    </div>
      
    </>
  )
}
export default App
