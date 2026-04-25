import React from 'react'

function Login() {
  return (
    <>
    <section className="container-fluid">
        <div className="row">
            <div className="col-12 m-auto">
                <div className="card">
                    <form>
                        <label>UserName</label>
                        <br />
                        <input type="text" className='form-control w-50' placeholder='enter username'/>
                        <br />
                        <label>Email</label>
                        <br />
                        <input type="email" className='form-control w-50' placeholder='enter your email' />
                        <br />
                        <label>Password</label>
                        <br />
                        <input type="password" className='form-control w-50' placeholder='enter your password'/>
                    </form>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Login
