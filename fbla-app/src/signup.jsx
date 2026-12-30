


function SignUp() {
    return (
        <>
        <div className="w-100 main-bg min-vh-100">
            <header className="signup-header">
                <img className="signup-banner" src="/roamly-banner.svg" alt="" />
                <img className="signup-logo" src="/LOGO.png" alt="Roamly" />
            </header>
            <main className="container text-center p-0 col-sm-12 col-md-6 col-lg-4 overflow-hidden">
               
                <div className="p-5">
                    <h1 className="mb-4">Welcome To Roamly!</h1>
                    <p className="text-muted ">Create an account to start</p>
                    <fieldset className="mb-3 text-start">
                        <input type="text" placeholder="Email" className="form-control mb-3" />
                        <input type="password" placeholder="Password" className="form-control" />
                    </fieldset>
                    <button className="btn btn-secondary w-100">Sign Up With Google</button>
                    <div className="d-flex justify-content-between mt-3 gap-2">
                        <button className="btn btn-secondary w-100">Login</button>
                        <button className="btn btn-primary w-100">Sign Up</button>
                    </div>
                </div>
            </main>
        </div>
        </>
    )
}

export default SignUp
