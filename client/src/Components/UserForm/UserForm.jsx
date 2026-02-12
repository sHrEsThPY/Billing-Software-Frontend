const UserForm = () => {
    return (
                <div className="mx-2 mt-2">
                  <div className="row">
                    <div className="card col-md-8 form-container">
                      <div className="card-body">
                        <form>
                          <div className="mb-3">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input
                              type="text"
                              name="name"
                              id="name"
                              className="form-control"
                              placeholder="Jhon Doe"
                            />
                          </div>
                          <div className="mb-3">
                            <label htmlFor="E-mail" className="form-label">E-mail</label>
                            <input
                              type="text"
                              name="E-mail"
                              id="E-mail"
                              className="form-control"
                              placeholder="example@gmail.com"
                            />
                          </div>
                          <div className="mb-3">
                          <label htmlFor="Password" className="form-label">Password</label>
                          <input
                             type="text"
                             name="Password"
                             id="Password"
                             className="form-control"
                             placeholder="********"
                             />
                          </div>
                          <div className="mb-3">
                            <button type="submit" className="btn btn-warning w-100">
                              Submit
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
        )
    }
export default UserForm;