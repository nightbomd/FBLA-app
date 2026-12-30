


function SignUp() {
    return (
        <>
            <main className="container text-center p-0 col-sm-12 col-md-6 col-lg-4 overflow-hidden">
                <img
                    className="w-100 d-block"
                    src="/roamly-banner.svg"
                    alt=""
                />
                <div className="p-5">
                    <img src="/LOGO.png" alt="FBLA Logo" />
                    <h1 className="mb-4">Welcome To Roamly!</h1>
                    <p className="text-muted ">Create an account to start</p>
                    <fieldset className="mb-3 text-start">
                        <label htmlFor="email" className="form-label text-start">Email</label>
                        <input type="text" placeholder="email" className="form-control" />
                        <label htmlFor="password" className="form-label text-start">Password</label>
                        <input type="password" placeholder="password" className="form-control" />
                    </fieldset>
                    <button className="btn btn-primary w-100">Sign Up With Google</button>
                    <div className="d-flex justify-content-between mt-3 gap-2">
                        <button className="btn btn-secondary w-100">Login</button>
                        <button className="btn btn-success w-100">Sign Up</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default SignUp
