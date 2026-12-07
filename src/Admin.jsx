
import { useEffect, useState } from "react";
import "./Admin.css";

const initialMenu = [
  { id: 1, name: "Truffle Cream Pasta", category: "Pasta", price: 420, available: true },
  { id: 2, name: "Classic Margherita", category: "Pizza", price: 380, available: true },
  { id: 3, name: "Garden Harvest Bowl", category: "Salads", price: 320, available: true },
  { id: 4, name: "Pink Sauce Penne", category: "Pasta", price: 390, available: true },
  { id: 5, name: "Four Cheese Pizza", category: "Pizza", price: 460, available: true },
  { id: 6, name: "Berry Bliss Cheesecake", category: "Desserts", price: 280, available: true },
  { id: 7, name: "Chocolate Fondant", category: "Desserts", price: 300, available: true },
  { id: 8, name: "Lavender Lemonade", category: "Drinks", price: 180, available: true },
];

const initialOrders = [
  { id: "LL1001", customer: "Ananya", items: "Truffle Cream Pasta", total: 420, status: "Preparing" },
  { id: "LL1002", customer: "Karthik", items: "Classic Margherita", total: 380, status: "Completed" },
  { id: "LL1003", customer: "Meera", items: "Garden Harvest Bowl", total: 320, status: "Pending" },
  { id: "LL1004", customer: "Arun", items: "Berry Bliss Cheesecake", total: 280, status: "Preparing" },
];

function Admin() {
  const [activePage, setActivePage] = useState("Overview");
  const [menu, setMenu] = useState(() => {
    try {
      const saved = localStorage.getItem("lavender-admin-menu");
      return saved ? JSON.parse(saved) : initialMenu;
    } catch {
      return initialMenu;
    }
  });
  const [orders, setOrders] = useState(initialOrders);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    category: "Pasta",
    price: "",
  });

  useEffect(() => {
    localStorage.setItem("lavender-admin-menu", JSON.stringify(menu));
  }, [menu]);

  const availableCount = menu.filter((item) => item.available).length;
  const totalValue = menu.reduce((sum, item) => sum + Number(item.price), 0);

  const filteredMenu = menu.filter((item) =>
    `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setEditingItem(null);
    setForm({ name: "", category: "Pasta", price: "" });
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
    });
    setShowForm(true);
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!form.name.trim() || Number(form.price) <= 0) return;

    if (editingItem) {
      setMenu((current) =>
        current.map((item) =>
          item.id === editingItem.id
            ? { ...item, ...form, price: Number(form.price) }
            : item
        )
      );
    } else {
      setMenu((current) => [
        ...current,
        {
          id: Date.now(),
          name: form.name.trim(),
          category: form.category,
          price: Number(form.price),
          available: true,
        },
      ]);
    }

    setShowForm(false);
  };

  const deleteItem = (id) => {
    const confirmed = window.confirm("Delete this menu item?");
    if (confirmed) {
      setMenu((current) => current.filter((item) => item.id !== id));
    }
  };

  const toggleAvailability = (id) => {
    setMenu((current) =>
      current.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      )
    );
  };

  const updateOrderStatus = (id, status) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  const navigation = [
    { name: "Overview", icon: "⌂" },
    { name: "Menu Management", icon: "▤" },
    { name: "Orders", icon: "▣" },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a href="/" className="admin-brand">
          <span className="admin-brand-mark">L</span>
          <span>
            Lavender Leaf
            <small>ADMINISTRATION</small>
          </span>
        </a>

        <div className="admin-menu-label">MAIN MENU</div>

        <nav className="admin-navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={activePage === item.name ? "admin-nav-item active" : "admin-nav-item"}
              onClick={() => setActivePage(item.name)}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Restaurant Manager</small>
            </div>
          </div>

          <a href="/" className="back-to-site">
            ↗ View Restaurant Website
          </a>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">LAVENDER LEAF / ADMIN</p>
            <h1>{activePage}</h1>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-online-dot" />
            <span>Admin Panel</span>
            <div className="admin-top-avatar">A</div>
          </div>
        </header>

        {activePage === "Overview" && (
          <section className="admin-content">
            <div className="admin-welcome">
              <div>
                <p>WELCOME BACK</p>
                <h2>A beautiful day to manage your restaurant.</h2>
                <span>Here's what's happening at Lavender Leaf.</span>
              </div>
              <div className="welcome-decoration">✦</div>
            </div>

            <div className="admin-stats-grid">
              <article className="admin-stat-card">
                <span className="stat-icon lavender-icon">▤</span>
                <p>Total Menu Items</p>
                <h3>{menu.length}</h3>
                <small>Items in your menu</small>
              </article>

              <article className="admin-stat-card">
                <span className="stat-icon green-icon">✓</span>
                <p>Available Items</p>
                <h3>{availableCount}</h3>
                <small>Currently available</small>
              </article>

              <article className="admin-stat-card">
                <span className="stat-icon orange-icon">▣</span>
                <p>Total Orders</p>
                <h3>{orders.length}</h3>
                <small>Demo order records</small>
              </article>

              <article className="admin-stat-card">
                <span className="stat-icon pink-icon">₹</span>
                <p>Menu Value</p>
                <h3>₹{totalValue.toLocaleString("en-IN")}</h3>
                <small>Combined listed prices</small>
              </article>
            </div>

            <div className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <h3>Recent Orders</h3>
                  <p>Latest sample order activity</p>
                </div>
                <button
                  className="admin-text-button"
                  onClick={() => setActivePage("Orders")}
                >
                  View all →
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>CUSTOMER</th>
                      <th>ITEM</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 4).map((order) => (
                      <tr key={order.id}>
                        <td className="order-id">{order.id}</td>
                        <td>{order.customer}</td>
                        <td>{order.items}</td>
                        <td>₹{order.total}</td>
                        <td>
                          <span className={`status-badge ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="admin-demo-note">
                These are sample records for dashboard preview, not real customer orders.
              </p>
            </div>
          </section>
        )}

        {activePage === "Menu Management" && (
          <section className="admin-content">
            <div className="admin-page-intro">
              <div>
                <h2>Your Menu</h2>
                <p>Add, update and manage your restaurant dishes.</p>
              </div>

              <button className="admin-primary-button" onClick={openAddForm}>
                + Add New Dish
              </button>
            </div>

            <div className="menu-toolbar">
              <input
                type="search"
                placeholder="Search dishes or categories..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <span>{filteredMenu.length} items</span>
            </div>

            <div className="admin-panel menu-management-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>DISH NAME</th>
                      <th>CATEGORY</th>
                      <th>PRICE</th>
                      <th>AVAILABILITY</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMenu.map((item) => (
                      <tr key={item.id}>
                        <td className="dish-name">{item.name}</td>
                        <td>{item.category}</td>
                        <td>₹{item.price}</td>
                        <td>
                          <button
                            className={item.available ? "availability available" : "availability unavailable"}
                            onClick={() => toggleAvailability(item.id)}
                          >
                            {item.available ? "Available" : "Sold Out"}
                          </button>
                        </td>
                        <td>
                          <div className="admin-actions">
                            <button
                              className="edit-action"
                              onClick={() => openEditForm(item)}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-action"
                              onClick={() => deleteItem(item.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredMenu.length === 0 && (
                      <tr>
                        <td colSpan="5" className="empty-table">
                          No menu items found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {activePage === "Orders" && (
          <section className="admin-content">
            <div className="admin-page-intro">
              <div>
                <h2>Order Management</h2>
                <p>Review and update order statuses.</p>
              </div>
              <span className="order-count">{orders.length} sample orders</span>
            </div>

            <div className="admin-panel">
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>CUSTOMER</th>
                      <th>ORDER DETAILS</th>
                      <th>TOTAL</th>
                      <th>UPDATE STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="order-id">{order.id}</td>
                        <td>{order.customer}</td>
                        <td>{order.items}</td>
                        <td>₹{order.total}</td>
                        <td>
                          <select
                            className="order-status-select"
                            value={order.status}
                            onChange={(event) =>
                              updateOrderStatus(order.id, event.target.value)
                            }
                          >
                            <option>Pending</option>
                            <option>Preparing</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="admin-demo-note">
                Sample orders only. Live customer orders require a backend connection.
              </p>
            </div>
          </section>
        )}
      </main>

      {showForm && (
        <div className="admin-modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="admin-form-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="admin-modal-close"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <p className="admin-form-eyebrow">MENU MANAGEMENT</p>
            <h2>{editingItem ? "Edit Dish" : "Add New Dish"}</h2>
            <p className="admin-form-description">
              Enter the details of your restaurant menu item.
            </p>

            <form onSubmit={handleSave}>
              <label>
                Dish Name
                <input
                  type="text"
                  required
                  placeholder="Enter dish name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                />
              </label>

              <label>
                Category
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                >
                  {["Pasta", "Pizza", "Salads", "Desserts", "Drinks"].map(
                    (category) => (
                      <option key={category}>{category}</option>
                    )
                  )}
                </select>
              </label>

              <label>
                Price (₹)
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="Enter price"
                  value={form.price}
                  onChange={(event) =>
                    setForm({ ...form, price: event.target.value })
                  }
                />
              </label>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-primary-button">
                  {editingItem ? "Save Changes" : "Add Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
