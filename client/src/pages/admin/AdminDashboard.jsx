import { Bar, Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import { useEffect, useState } from "react";
import API from "../../services/api";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    temples: 0,
    bookings: 0,
    donations: 0,
    pendingDonations: 0,
    failedDonations: 0,
    reviews: 0,
    users: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    auditLogs: 0,
    totalRevenue: 0,
    averageRating: 0,
    topTemples: []
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        setError("");

        const res = await API.get("/dashboard/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
        setError("Unable to load live dashboard stats right now.");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const data = {
  labels: ["Temples", "Users", "Bookings", "Paid Donations", "Reviews", "Audit Logs"],
  datasets: [
    {
      label: "Total",
      data: [
        stats.temples,
        stats.users,
        stats.bookings,
        stats.donations,
        stats.reviews,
        stats.auditLogs
      ],
      backgroundColor: ["#17a2b8", "#28a745", "#ffc107", "#f97316", "#6366f1"]
    }
  ]
};

  const bookingStatusData = {
    labels: ["Confirmed", "Completed", "Cancelled"],
    datasets: [{
      data: [stats.confirmedBookings, stats.completedBookings, stats.cancelledBookings],
      backgroundColor: ["#16856b", "#3973a8", "#c85b4b"],
      borderWidth: 0
    }]
  };

  const metrics = [
    ["Temples", stats.temples],
    ["Registered users", stats.users],
    ["Total bookings", stats.bookings],
    ["Confirmed bookings", stats.confirmedBookings],
    ["Completed visits", stats.completedBookings],
    ["Cancelled bookings", stats.cancelledBookings],
    ["Paid donations", stats.donations],
    ["Pending donations", stats.pendingDonations],
    ["Failed donations", stats.failedDonations],
    ["Donation revenue", `₹${stats.totalRevenue}`],
    ["Reviews", stats.reviews],
    ["Average rating", stats.reviews ? `${stats.averageRating}/5` : "—"],
    ["Audit logs", stats.auditLogs]
  ];

  if (loading) {
    return (
      <div className="container mt-4">
        <h2 className="mb-4">Dashboard</h2>
        <div className="alert alert-info shadow-sm border-0">
          Loading dashboard analytics...
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <h2 className="mb-4">Dashboard</h2>

      {error ? (
        <div className="alert alert-warning shadow-sm border-0">{error}</div>
      ) : null}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-3 mb-4">
        {metrics.map(([label, value]) => (
          <div className="col" key={label}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="text-muted small">{label}</div>
                <div className="h3 mb-0 mt-2">{value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-8">
          <div className="card h-100 border-0 shadow-sm p-3">
            <h4 className="h6 mb-3">Platform totals</h4>
            <div style={{ height: 280 }}>
              <Bar
                data={data}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } }
                }}
              />
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card h-100 border-0 shadow-sm p-3">
            <h4 className="h6 mb-3">Booking status</h4>
            <div style={{ height: 280 }}>
              <Doughnut
                data={bookingStatusData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: "bottom" } }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card p-3 border-0 shadow-sm">
        <h4 className="mb-3">Top Temples By Booking</h4>
        {stats.topTemples?.length ? (
          <ul className="list-group list-group-flush">
            {stats.topTemples.map((temple) => (
              <li key={temple._id} className="list-group-item d-flex justify-content-between align-items-center">
                <span>{temple._id || "Unknown Temple"}</span>
                <span className="badge bg-primary rounded-pill">{temple.bookings}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mb-0 text-muted">No booking analytics yet.</p>
        )}
      </div>

    </div>
  );
}

export default AdminDashboard;

// import { useEffect, useState } from "react";
// import API from "../../services/api";

// function AdminDashboard() {
//   const [users, setUsers] = useState([]);
//   const [temples, setTemples] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [newTemple, setNewTemple] = useState({ name: "", location: "", description: "" });
//   const [newTempleImage, setNewTempleImage] = useState(null);
//   const [editTemple, setEditTemple] = useState(null);
//   const [editTempleImage, setEditTempleImage] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       setLoading(true);
//       const usersRes = await API.get("/admin/users");
//       const templesRes = await API.get("/admin/temples");
//       setUsers(usersRes.data);
//       setTemples(templesRes.data);
//       setLoading(false);
//     }
//     fetchData();
//   }, []);

//   // Delete temple
//   const handleDeleteTemple = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this temple?")) return;
//     await API.delete(`/admin/temples/${id}`);
//     setTemples(temples.filter((t) => t._id !== id));
//   };

//   // Add new temple
//   const handleAddTemple = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append('name', newTemple.name);
//     formData.append('location', newTemple.location);
//     formData.append('description', newTemple.description);
//     if (newTempleImage) formData.append('image', newTempleImage);
//     const res = await API.post("/admin/temples", formData, { headers: { 'Content-Type': 'multipart/form-data' } });
//     setTemples([...temples, res.data]);
//     setNewTemple({ name: "", location: "", description: "" });
//     setNewTempleImage(null);
//   };

//   // Edit temple
//   const handleEditTemple = (temple) => {
//     setEditTemple({ ...temple });
//   };
//   const handleEditTempleChange = (e) => {
//     setEditTemple({ ...editTemple, [e.target.name]: e.target.value });
//   };
//   const handleUpdateTemple = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append('name', editTemple.name);
//     formData.append('location', editTemple.location);
//     formData.append('description', editTemple.description);
//     if (editTempleImage) formData.append('image', editTempleImage);
//     const res = await API.put(`/admin/temples/${editTemple._id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
//     setTemples(temples.map((t) => (t._id === editTemple._id ? res.data : t)));
//     setEditTemple(null);
//     setEditTempleImage(null);
//   };


//   if (loading) return <div className="container mt-5">Loading...</div>;

//   return (
//     <div className="container mt-5">
//       <div className="bg-white rounded shadow p-4 mb-4" style={{ borderLeft: '8px solid #4B2E83' }}>
//         <h2 className="mb-1" style={{ color: '#4B2E83', fontWeight: 700, letterSpacing: 1 }}>Admin Dashboard <span style={{ fontSize: 28 }}>🛕</span></h2>
//         <p className="text-muted mb-0">Manage users and temples with ease.</p>
//       </div>

//       <div className="row g-4 mb-4">
//         <div className="col-md-6">
//           <div className="card h-100 shadow-sm border-0">
//             <div className="card-body">
//               <h4 className="card-title mb-3" style={{ color: '#F59E42' }}>Users <span className="badge bg-secondary">{users.length}</span> <span style={{ fontSize: 22 }}>👤</span></h4>
//               <ul className="list-group list-group-flush">
//                 {users.map((u) => (
//                   <li key={u._id} className="list-group-item d-flex justify-content-between align-items-center">
//                     <span><b>{u.name}</b></span>
//                     <span className="text-muted" style={{ fontSize: 13 }}>{u.email}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//         <div className="col-md-6">
//           <div className="card h-100 shadow-sm border-0">
//             <div className="card-body">
//               <h4 className="card-title mb-3" style={{ color: '#4B2E83' }}>Temples <span className="badge bg-warning text-dark">{temples.length}</span> <span style={{ fontSize: 22 }}>🏯</span></h4>
//               <ul className="list-group list-group-flush mb-3">
//                 {temples.map((t) => (
//                   <li key={t._id} className="list-group-item d-flex justify-content-between align-items-center">
//                     <span className="d-flex align-items-center">
//                       {t.image && <img src={t.image} alt={t.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, marginRight: 12, border: '1px solid #eee' }} />}
//                       <span>
//                         <b>{t.name}</b> <span className="text-muted">({t.location})</span>
//                       </span>
//                     </span>
//                     <span>
//                       <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEditTemple(t)} title="Edit"><i className="bi bi-pencil"></i> Edit</button>
//                       <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteTemple(t._id)} title="Delete"><i className="bi bi-trash"></i> Delete</button>
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//               {/* Add Temple Form */}
//               <div className="card p-3 bg-light border-0">
//                 <h5 className="mb-3" style={{ color: '#4B2E83' }}>Add New Temple</h5>
//                 <form onSubmit={handleAddTemple} className="row g-2 align-items-end" encType="multipart/form-data">
//                   <div className="col-md-3">
//                     <input type="text" name="name" className="form-control" placeholder="Temple Name" value={newTemple.name} onChange={e => setNewTemple({ ...newTemple, name: e.target.value })} required />
//                   </div>
//                   <div className="col-md-3">
//                     <input type="text" name="location" className="form-control" placeholder="Location" value={newTemple.location} onChange={e => setNewTemple({ ...newTemple, location: e.target.value })} required />
//                   </div>
//                   <div className="col-md-4">
//                     <input type="text" name="description" className="form-control" placeholder="Description" value={newTemple.description} onChange={e => setNewTemple({ ...newTemple, description: e.target.value })} />
//                   </div>
//                   <div className="col-md-2">
//                     <input type="file" accept="image/*" className="form-control" onChange={e => setNewTempleImage(e.target.files[0])} />
//                   </div>
//                   <div className="col-12 mt-2">
//                     <button className="btn btn-success w-100">Add Temple</button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Edit Temple Modal */}
//       {editTemple && (
//         <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.3)' }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header bg-warning bg-opacity-25">
//                 <h5 className="modal-title" style={{ color: '#4B2E83' }}>Edit Temple</h5>
//                 <button type="button" className="btn-close" onClick={() => setEditTemple(null)}></button>
//               </div>
//               <form onSubmit={handleUpdateTemple}>
//                 <div className="modal-body">
//                   <input type="text" name="name" className="form-control mb-2" placeholder="Temple Name" value={editTemple.name} onChange={handleEditTempleChange} required />
//                   <input type="text" name="location" className="form-control mb-2" placeholder="Location" value={editTemple.location} onChange={handleEditTempleChange} required />
//                   <input type="text" name="description" className="form-control mb-2" placeholder="Description" value={editTemple.description} onChange={handleEditTempleChange} />
//                   <input type="file" accept="image/*" className="form-control mb-2" onChange={e => setEditTempleImage(e.target.files[0])} />
//                   {editTemple.image && (
//                     <img src={editTemple.image} alt="Current" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #eee' }} className="mb-2" />
//                   )}
//                 </div>
//                 <div className="modal-footer">
//                   <button type="button" className="btn btn-secondary" onClick={() => setEditTemple(null)}>Cancel</button>
//                   <button type="submit" className="btn btn-primary">Save Changes</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default AdminDashboard;
