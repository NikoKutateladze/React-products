import { useState } from 'react'

function Card({ title, image, description, type, price}) {
    const [toggle, setToggle] = useState(false);
  
    function toggleFunction() {
    if(toggle == false) {
      setToggle(true)
    } else {
      setToggle(false)
    }
  }
    return (
        <div className="card">
            
            <div className="img-wrapper">
                <div className="type">{type}</div>
                <img src={image} alt="image1" />
                <h1 className="title">{title} - {price}$</h1>
                <p>{description}</p>
            </div>
            <div className="button-wrapper">
                <button className="openButton">Open</button>
                <button className="likeButton" onClick={toggleFunction}>
                    <span className="like">{toggle ? "★ Liked" : "☆ Like"}</span>
                </button>
            </div>
        </div>
    )
}
export default Card