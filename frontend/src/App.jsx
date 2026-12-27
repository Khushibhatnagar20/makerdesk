function App() {
  const orders = [
    { name: "Custom Portrait", customer: "Aarav", status: "In Progress" },
    { name: "Hand-painted Tote", customer: "Ananya", status: "Pending" },
    { name: "Custom Phone Case", customer: "Riya", status: "Completed" },
  ];

  return (
    <div style={{ fontFamily: "Arial", background: "#f8f5f0", minHeight: "100vh", padding: "30px", color: "#302820" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#754c38" }}>MakerDesk.</h1>
        <span>Your creative business, organised.</span>
      </header>

      <main style={{ maxWidth: "1000px", margin: "50px auto" }}>
        <h2 style={{ color: "#302820" }}>Welcome to your workspace 👋</h2>
        <p>Manage your creations, customers and orders in one place.</p>

        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", marginTop: "30px" }}>
          {[
            ["Total Products", "12"],
            ["Total Orders", "08"],
            ["Customers", "06"],
          ].map(([title, number]) => (
            <div key={title} style={{ background: "white", padding: "25px", borderRadius: "12px", flex: "1", minWidth: "150px" }}>
              <p>{title}</p>
              <h2 style={{ color: "#302820" }}>{number}</h2>
            </div>
          ))}
        </div>

        <section style={{ background: "white", padding: "25px", borderRadius: "12px", marginTop: "30px" }}>
          <h2 style={{ color: "#302820" }}>Recent Orders</h2>
          {orders.map((order) => (
            <div key={order.name} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #eee", padding: "15px 0", gap: "10px", flexWrap: "wrap" }}>
              <strong>{order.name}</strong>
              <span>{order.customer}</span>
              <span>{order.status}</span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;

