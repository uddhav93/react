import React from 'react'
import img1 from './images/cypher1.png'
import head from './images/heading.png'
function Cyprus() {
  return (
    <>
    <section className="container-fluid mb-4">
        <div className="row">
            <div className="col-sm-6">
                {/* <h2>Cypher</h2> */}
                <img src={head} alt="heading" className='img-fluid' height={40} width={100} />
                <p>
                    Cypher makes sure students ask honest brave
                    and thoughtful questions.
                </p>
                <ul className='list-group mb-3'>
                    <li className='list-group-item'>Understands how students learn</li>
                    <li className='list-group-item'>Guides thinking, not answers</li>
                    <li className='list-group-item'>Personalized learning support</li>
                    <li className='list-group-item'>Builds independent thinkers, not AI-dependent learners</li>
                </ul>
                <button className='btn btn-outline-danger'>Know More</button>
            </div>
            <div className="col-sm-6">
                <img src={img1} alt="image" className='img-fluid' height={400} width={400} />
            </div>
        </div>
    </section>
    </>
  )
}

export default Cyprus
