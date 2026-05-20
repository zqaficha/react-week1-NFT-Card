import './App.css'
import  ethereum from '/public/images/icon-ethereum.svg'
import clock from '/public/images/icon-clock.svg'
import avatar from '/public/images/image-avatar.png'



export default function ComponentName() {
  return (
    <>
      <div className="card">
          <img className="main-img" src="./images/image-equilibrium.jpg" alt="card image" />
          
          <h1>Equilibrium #3429</h1>

          <p className="description">Our Equilibrium collection promotes balance and calm.</p>

          <div className="info">

            <div className="crypto">  
              <img src={ethereum} alt="ethereum icon" />
              <span>0.041 ETH</span>
            </div>

            <div className="time">
              <img src={clock} alt="clock icon" />
              <span>3 days left</span>
            </div>
          </div>

          <hr />

        <div className="profile">
            <img src={avatar} alt="profile image" />
            <p>
              Creation of 
              <span>Jules Wyvern</span>

            </p>

        </div>
    </div>
    </>
  )
}
