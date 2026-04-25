import React from 'react'
import backgound from './images/background.jpg'


function Hero() {
    const heroStyle={
        backgroundImage:`url(${backgound})`,
        backgoundSize:'cover',
        backgoundRepeat:'no-repeat',
        padding:'10%',
        height:'70vh',
        width:'100%',
        textAlign: 'center'
    }
  return (
    <>
        <section style={heroStyle}>
            <h1>A Complete AI Ecosystem <br/> For K-12 Schools</h1>
            <p className='mb-3'>Everything a school needs to lead the AI era. Personalised AI companions for every student. 
                Intelligent tools that free teachers to teach. Physical AI labs where ideas come alive. 
                And the infrastructure to run it all — securely, on your terms.
            </p>
            <button className='btn btn-outline-danger'>Schedule a Call</button>
        </section>
    </>
  )
}

export default Hero
