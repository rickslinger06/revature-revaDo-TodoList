import { useEffect, useState } from "react";
import type { UserDetails } from "../../data/UserDetails";
import { changeRole, getAllUser } from "../../services/AuthService";



function Admin() {

  const [users, setUsers] = useState<UserDetails[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);



  const handleRoleChange = async (userId:string) : Promise<void> => {
  
    await changeRole(userId);
    setUsers(prev =>
      prev.map(user =>
        user.userId === userId
          ? { ...user, role: user.role === "USER" ? "ADMIN" : "USER" }
          : user
      )
    );

    
  }


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUser(page);
        setUsers(data.content);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    };

    fetchUsers();
  }, [page]);

  return (
    <div className="container mt-5">

      <h2 className="mb-4 text-center">User Management</h2>

      <div className="row">

        {users.map(user => (
          <div className="col-md-4 mb-4" key={user.userId}>
            <div className="card shadow-sm h-100">

              <div className="card-body text-center">

                <i className="bi bi-person-circle mb-3"
                   style={{ fontSize: "3rem", color: "#0d6efd" }}></i>

                <h5 className="card-title">{user.username}</h5>

                <p className="text-muted mb-1">
                  <strong>ID:</strong> {user.userId}
                </p>

                <p className="text-muted mb-3">
                  <strong>Role:</strong> {user.role}
                </p>

                <p className="text-muted mb-3">
                  <strong>Email:</strong> {user.email}
                </p>


                <button
                onClick={() => {
                  if (window.confirm(`Change role to ${user.role === "ADMIN" ? "USER" :"ADMIN"}`)) {
                    handleRoleChange(user.userId);
                  }
                }}  
                className="btn btn-outline-danger btn-sm"
              >
                Change Role
              </button>

              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Pagination */}
      <nav className="d-flex justify-content-center mt-4">

        <ul className="pagination">

          <li className={`page-item ${page === 0 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setPage(prev => prev - 1)}
            >
              Previous
            </button>
          </li>

          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${page === i ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setPage(i)}
              >
                {i + 1}
              </button>
            </li>
          ))}

          <li className={`page-item ${page === totalPages - 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setPage(prev => prev + 1)}
            >
              Next
            </button>
          </li>

        </ul>

      </nav>

    </div>
  );
}

export default Admin;