import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";


function Profile() {
  const user = useSelector((state: RootState) => state.user.userDetails);


  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Profile</h1>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0">
            <div className="card-body text-center">

              <div className="mb-3">
                <i className="bi bi-person-circle" style={{ fontSize: "4rem", color: "#0d6efd" }}></i>
              </div>

              <h4 className="card-title mb-3">{user?.username}</h4>

              <div className="text-start mt-4">

                <div className="mb-3">
                  <strong>User ID:</strong>
                  <div className="text-muted">{user?.userId}</div>
                </div>

                <div className="mb-3">
                  <strong>Username:</strong>
                  <div className="text-muted">{user?.username}</div>
                </div>

                <div className="mb-3">
                  <strong>Role:</strong>
                  <div className="text-muted">{user?.role}</div>
                </div>
                  <div className="mb-3">
                  <strong>Email:</strong>
                  <div className="text-muted">{user?.email}</div>
                </div>

              </div>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;