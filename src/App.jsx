
import { useState } from "react";
import "./App.css";

const initialMenu = [
  { id: 1, name: "Truffle Cream Pasta", category: "Pasta", price: 420, description: "Silky parmesan cream, wild mushrooms and truffle oil.", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900", available: true },
  { id: 2, name: "Classic Margherita", category: "Pizza", price: 380, description: "San Marzano tomato, fresh mozzarella and basil.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900", available: true },
  { id: 3, name: "Garden Harvest Bowl", category: "Salads", price: 320, description: "Seasonal greens, avocado, cherry tomatoes and seeds.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900", available: true },
  { id: 4, name: "Pink Sauce Penne", category: "Pasta", price: 390, description: "Penne tossed in a rich tomato and cream sauce.", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900", available: true },
  { id: 5, name: "Four Cheese Pizza", category: "Pizza", price: 460, description: "Mozzarella, parmesan, gorgonzola and ricotta.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900", available: true },
  { id: 6, name: "Berry Bliss Cheesecake", category: "Desserts", price: 280, description: "Creamy cheesecake topped with fresh seasonal berries.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900", available: true },
  { id: 7, name: "Chocolate Fondant", category: "Desserts", price: 300, description: "Warm chocolate cake with a molten centre.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900", available: true },
  { id: 8, name: "Lavender Lemonade", category: "Drinks", price: 180, description: "A refreshing house-made lemonade with lavender.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=900&q=80", available: true },
];

const categories = ["All", "Pasta", "Pizza", "Salads", "Desserts", "Drinks"];

const galleryImages = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900",
  "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=900",
];

const adminStyles = {
  page: { minHeight: "100vh", background: "#F7F1FA", color: "#39313B", fontFamily: "Arial, sans-serif", padding: "28px" },
  panel: { maxWidth: "1250px", margin: "0 auto" },
  card: { background: "#FFFFFF", borderRadius: "14px", padding: "22px", boxShadow: "0 4px 20px rgba(73,54,83,0.06)" },
  button: { background: "#80609A", color: "#FFFFFF", border: "none", borderRadius: "8px", padding: "11px 17px", cursor: "pointer", fontWeight: "600" },
  input: { width: "100%", padding: "12px", border: "1px solid #DED3E5", borderRadius: "8px", marginTop: "7px", boxSizing: "border-box", background: "#FFFFFF", color: "#39313B" },
};

const accountStyles = {
  label: { display: "block", color: "#493653", fontSize: "13px", fontWeight: "600", marginBottom: "15px" },
  input: { width: "100%", padding: "13px", marginTop: "7px", border: "1px solid #EADFEA", borderRadius: "8px", boxSizing: "border-box", fontSize: "14px", color: "#39313B", background: "#FFFFFF" },
  button: { background: "#80609A", color: "#FFFFFF", border: "none", borderRadius: "8px", padding: "13px 18px", cursor: "pointer", fontWeight: "600" },
  secondary: { background: "#F1EAF4", color: "#493653", border: "none", borderRadius: "8px", padding: "11px 16px", cursor: "pointer", fontWeight: "600" },
  card: { background: "#FBF8FC", border: "1px solid #EEE5F1", borderRadius: "12px", padding: "16px" },
};

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

// ADMIN LOGIN
function AdminLogin({ onLogin, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!onLogin(email.trim(), password)) {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#F7F1FA,#E9DDED)", display: "flex", alignItems: "center", justifyContent: "center", padding: "25px", fontFamily: "Arial,sans-serif", boxSizing: "border-box" }}>
      <div style={{ width: "100%", maxWidth: "430px", background: "#FFFFFF", borderRadius: "20px", padding: "40px", boxShadow: "0 15px 50px rgba(73,54,83,0.12)", boxSizing: "border-box" }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ width: "65px", height: "65px", borderRadius: "50%", background: "#80609A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "34px", fontFamily: "Georgia,serif", margin: "0 auto 18px" }}>L</div>
          <p style={{ color: "#80609A", letterSpacing: "4px", fontSize: "11px" }}>LAVENDER LEAF</p>
          <h1 style={{ color: "#493653", fontFamily: "Georgia,serif", fontSize: "30px", fontWeight: "500" }}>Welcome Back</h1>
          <p style={{ color: "#817687", fontSize: "14px" }}>Sign in to manage your restaurant.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (!onLogin(email.trim(), password)) setError("Invalid email or password. Please try again."); }}>
          <label style={accountStyles.label}>Email Address
            <input type="email" required autoComplete="username" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="Enter admin email" style={accountStyles.input} />
          </label>
          <label style={accountStyles.label}>Password
            <div style={{ position: "relative" }}>
              <input type={showPassword ? "text" : "password"} required autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} placeholder="Enter your password" style={{ ...accountStyles.input, paddingRight: "65px" }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "12px", top: "19px", border: 0, background: "transparent", color: "#80609A", cursor: "pointer" }}>{showPassword ? "Hide" : "Show"}</button>
            </div>
          </label>
          {error && <p style={{ color: "#A83232", background: "#FCEBEC", padding: "12px", borderRadius: "8px", fontSize: "13px" }}>{error}</p>}
          <button type="submit" style={{ ...accountStyles.button, width: "100%" }}>Sign In →</button>
        </form>
        <div style={{ textAlign: "center", marginTop: "25px", borderTop: "1px solid #EEE7F1", paddingTop: "20px" }}>
          <button onClick={onBack} style={{ border: 0, background: "transparent", color: "#80609A", cursor: "pointer" }}>← Back to Lavender Leaf</button>
        </div>
        <p style={{ textAlign: "center", color: "#A49AA8", fontSize: "11px", marginTop: "22px" }}>LAVENDER LEAF · ADMIN PORTAL</p>
      </div>
    </div>
  );
}

// ADMIN DASHBOARD
function AdminDashboard({ menu, setMenu, orders, onBack, onLogout }) {
  const [section, setSection] = useState("Overview");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", category: "Pasta", price: "", description: "", image: "" });
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  const resetForm = () => {
    setForm({ name: "", category: "Pasta", price: "", description: "", image: "" });
    setEditingId(null);
  };

  const saveDish = (event) => {
    event.preventDefault();
    const dish = {
      ...form,
      id: editingId || Date.now(),
      price: Number(form.price),
      available: editingId ? menu.find((item) => item.id === editingId)?.available ?? true : true,
      image: form.image.trim() || initialMenu[0].image,
    };
    if (editingId) setMenu((current) => current.map((item) => item.id === editingId ? dish : item));
    else setMenu((current) => [...current, dish]);
    resetForm();
    alert(editingId ? "Menu item updated!" : "New menu item added!");
  };

  const editDish = (dish) => {
    setEditingId(dish.id);
    setForm({ name: dish.name, category: dish.category, price: String(dish.price), description: dish.description, image: dish.image });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteDish = (id) => {
    if (window.confirm("Are you sure you want to delete this dish?")) {
      setMenu((current) => current.filter((item) => item.id !== id));
      if (editingId === id) resetForm();
    }
  };

  const toggleAvailability = (id) => {
    setMenu((current) => current.map((item) => item.id === id ? { ...item, available: !item.available } : item));
  };

  const navItems = ["Overview", "Menu Management", "Orders"];

  return (
    <div style={adminStyles.page}>
      <div style={adminStyles.panel}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px", marginBottom: "30px" }}>
          <div>
            <p style={{ color: "#80609A", letterSpacing: "3px", fontSize: "11px" }}>LAVENDER LEAF</p>
            <h1 style={{ margin: "5px 0", color: "#493653" }}>Admin Dashboard</h1>
            <p style={{ color: "#817687", margin: 0 }}>Manage your restaurant</p>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button style={{ ...adminStyles.button, background: "#E8DDED", color: "#493653" }} onClick={onBack}>← Back to Website</button>
            <button style={{ ...adminStyles.button, background: "#A94B55" }} onClick={onLogout}>Logout ↗</button>
          </div>
        </header>

        <nav style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "25px" }}>
          {navItems.map((item) => <button key={item} onClick={() => { setSection(item); resetForm(); }} style={{ ...adminStyles.button, background: section === item ? "#493653" : "#E8DDED", color: section === item ? "#FFFFFF" : "#493653" }}>{item}</button>)}
        </nav>

        {section === "Overview" && <>
          <h2>Welcome back!</h2>
          <p style={{ color: "#817687" }}>Here's your restaurant overview.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "16px", margin: "22px 0" }}>
            {[["Total Menu Items", menu.length], ["Available Dishes", menu.filter((item) => item.available).length], ["Total Demo Orders", orders.length], ["Demo Revenue", `₹${totalRevenue}`]].map(([label, value]) => <div key={label} style={adminStyles.card}><p style={{ color: "#817687" }}>{label}</p><h2 style={{ color: "#80609A" }}>{value}</h2></div>)}
          </div>
          <div style={adminStyles.card}><h3>Quick Actions</h3><p>Manage dishes, update availability and view customer demo orders.</p><button style={adminStyles.button} onClick={() => setSection("Menu Management")}>Manage Menu →</button></div>
        </>}

        {section === "Menu Management" && <>
          <h2>Menu Management</h2>
          <p style={{ color: "#817687" }}>Add new dishes or update your existing menu.</p>
          <form onSubmit={saveDish} style={{ ...adminStyles.card, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "15px", margin: "20px 0" }}>
            <label>Dish name<input style={adminStyles.input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Enter dish name" /></label>
            <label>Category<select style={adminStyles.input} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.filter((item) => item !== "All").map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Price (₹)<input style={adminStyles.input} type="number" min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required placeholder="Enter price" /></label>
            <label>Image URL<input style={adminStyles.input} value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Paste image URL (optional)" /></label>
            <label style={{ gridColumn: "1 / -1" }}>Description<textarea style={adminStyles.input} rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required placeholder="Describe the dish" /></label>
            <div style={{ gridColumn: "1 / -1", display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button style={adminStyles.button} type="submit">{editingId ? "Update Dish" : "Add Dish"}</button>
              {editingId && <button type="button" style={{ ...adminStyles.button, background: "#777" }} onClick={resetForm}>Cancel Edit</button>}
            </div>
          </form>
          <div style={{ ...adminStyles.card, overflowX: "auto" }}>
            <h3>Current Menu ({menu.length})</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "650px" }}>
              <thead><tr style={{ textAlign: "left", background: "#F7F1FA" }}>{["Dish", "Category", "Price", "Availability", "Actions"].map((heading) => <th key={heading} style={{ padding: "13px" }}>{heading}</th>)}</tr></thead>
              <tbody>{menu.map((item) => <tr key={item.id} style={{ borderBottom: "1px solid #EEE7F1" }}>
                <td style={{ padding: "13px" }}>{item.name}</td><td style={{ padding: "13px" }}>{item.category}</td><td style={{ padding: "13px" }}>₹{item.price}</td>
                <td style={{ padding: "13px" }}><button onClick={() => toggleAvailability(item.id)} style={{ border: 0, borderRadius: "20px", padding: "7px 10px", cursor: "pointer", background: item.available ? "#E1F4E8" : "#FCE5E5", color: item.available ? "#247343" : "#A83232" }}>{item.available ? "Available" : "Sold Out"}</button></td>
                <td style={{ padding: "13px", whiteSpace: "nowrap" }}><button onClick={() => editDish(item)} style={{ ...adminStyles.button, padding: "7px 10px", marginRight: "6px" }}>Edit</button><button onClick={() => deleteDish(item.id)} style={{ ...adminStyles.button, padding: "7px 10px", background: "#A94B55" }}>Delete</button></td>
              </tr>)}</tbody>
            </table>
            {menu.length === 0 && <p>No menu items yet. Add your first dish above.</p>}
          </div>
        </>}

        {section === "Orders" && <>
          <h2>Customer Orders</h2>
          <p style={{ color: "#817687" }}>Orders submitted through this website demo.</p>
          <div style={{ ...adminStyles.card, overflowX: "auto", marginTop: "20px" }}>
            {orders.length === 0 ? <p>No orders received yet. Demo orders will appear here after checkout.</p> : <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "650px" }}>
              <thead><tr style={{ textAlign: "left", background: "#F7F1FA" }}>{["Order ID", "Customer", "Email", "Items", "Total"].map((heading) => <th key={heading} style={{ padding: "13px" }}>{heading}</th>)}</tr></thead>
              <tbody>{orders.map((order) => <tr key={order.id} style={{ borderBottom: "1px solid #EEE7F1" }}>
                <td style={{ padding: "13px" }}>#{order.id}</td><td style={{ padding: "13px" }}>{order.customerName || "Guest"}</td><td style={{ padding: "13px" }}>{order.customerEmail || "—"}</td><td style={{ padding: "13px" }}>{order.items.join(", ")}</td><td style={{ padding: "13px" }}>₹{order.total}</td>
              </tr>)}</tbody>
            </table>}
          </div>
        </>}
        <p style={{ marginTop: "30px", color: "#8B7F91", fontSize: "12px" }}>Lavender Leaf Admin · Frontend demo version</p>
      </div>
    </div>
  );
}

// CUSTOMER ACCOUNT
function CustomerAccount({ customer, setCustomer, accounts, setAccounts, orders, menu, favorites, toggleFavorite, onClose }) {
  const [view, setView] = useState(customer ? "profile" : "login");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get("email").trim().toLowerCase();
    const password = data.get("password");
    const found = accounts.find((account) => account.email === email && account.password === password);

    if (!found) {
      setError("We couldn't find an account with those details.");
      return;
    }

    setCustomer({ name: found.name, email: found.email, phone: found.phone });
    setError("");
    setView("profile");
  };

  const handleSignup = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const email = data.get("email").trim().toLowerCase();
    const phone = data.get("phone").trim();
    const password = data.get("password");

    if (accounts.some((account) => account.email === email)) {
      setError("An account with this email already exists. Please sign in.");
      return;
    }

    const newAccount = { name, email, phone, password };
    const updatedAccounts = [...accounts, newAccount];
    setAccounts(updatedAccounts);
    localStorage.setItem("ll_customer_accounts", JSON.stringify(updatedAccounts));
    setCustomer({ name, email, phone });
    setError("");
    setView("profile");
  };

  const logout = () => {
    setCustomer(null);
    setView("login");
    setMessage("You have been logged out.");
  };

  const customerOrders = customer ? orders.filter((order) => order.customerEmail?.toLowerCase() === customer.email.toLowerCase()) : [];
  const favouriteItems = menu.filter((item) => favorites.includes(item.id));

  const sectionButton = (label, target) => (
    <button onClick={() => { setView(target); setMessage(""); }} style={{ ...accountStyles.secondary, background: view === target ? "#493653" : "#F1EAF4", color: view === target ? "#FFFFFF" : "#493653" }}>{label}</button>
  );

  return (
    <div style={{ color: "#39313B" }}>
      <div style={{ textAlign: "center", marginBottom: "25px" }}>
        <div style={{ width: "55px", height: "55px", borderRadius: "50%", background: "#80609A", color: "#FFFFFF", display: "grid", placeItems: "center", fontFamily: "Georgia,serif", fontSize: "29px", margin: "0 auto 12px" }}>L</div>
        <p className="eyebrow">LAVENDER LEAF</p>
        <h2 style={{ color: "#493653", fontFamily: "Georgia,serif", fontWeight: "500", margin: "8px 0" }}>{customer ? `Hello, ${customer.name.split(" ")[0]}` : "Your Account"}</h2>
        <p style={{ color: "#817687", fontSize: "13px" }}>{customer ? "Your little corner at Lavender Leaf." : "Sign in or create an account to continue."}</p>
      </div>

      {message && <p style={{ color: "#247343", background: "#EAF6ED", padding: "10px", borderRadius: "8px", fontSize: "13px" }}>{message}</p>}
      {error && <p style={{ color: "#A83232", background: "#FCEBEC", padding: "10px", borderRadius: "8px", fontSize: "13px" }}>{error}</p>}

      {!customer && <>
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          {sectionButton("Sign In", "login")}
          {sectionButton("Create Account", "signup")}
        </div>

        {view === "login" && <form onSubmit={handleLogin}>
          <label style={accountStyles.label}>Email Address<input name="email" type="email" required placeholder="you@example.com" style={accountStyles.input} /></label>
          <label style={accountStyles.label}>Password<input name="password" type="password" required placeholder="Enter your password" style={accountStyles.input} /></label>
          <button type="submit" style={{ ...accountStyles.button, width: "100%" }}>Sign In →</button>
        </form>}

        {view === "signup" && <form onSubmit={handleSignup}>
          <label style={accountStyles.label}>Full Name<input name="name" required minLength="2" placeholder="Your name" style={accountStyles.input} /></label>
          <label style={accountStyles.label}>Email Address<input name="email" type="email" required placeholder="you@example.com" style={accountStyles.input} /></label>
          <label style={accountStyles.label}>Phone Number<input name="phone" type="tel" required pattern="[0-9+ -]{8,15}" placeholder="Your phone number" style={accountStyles.input} /></label>
          <label style={accountStyles.label}>Create Password<input name="password" type="password" required minLength="6" placeholder="At least 6 characters" style={accountStyles.input} /></label>
          <button type="submit" style={{ ...accountStyles.button, width: "100%" }}>Create My Account →</button>
        </form>}
        <p style={{ color: "#988D9B", fontSize: "11px", textAlign: "center", marginTop: "18px" }}>Demo account feature. Use a personal test password, not a password used for other services.</p>
      </>}

      {customer && <>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "20px" }}>
          {sectionButton("My Profile", "profile")}
          {sectionButton("My Orders", "orders")}
          {sectionButton("Favourites", "favorites")}
        </div>

        {view === "profile" && <div style={accountStyles.card}>
          <h3 style={{ color: "#493653", marginTop: 0 }}>Personal Details</h3>
          <p style={{ color: "#817687", fontSize: "12px" }}>YOUR NAME</p><strong>{customer.name}</strong>
          <p style={{ color: "#817687", fontSize: "12px" }}>EMAIL ADDRESS</p><strong>{customer.email}</strong>
          <p style={{ color: "#817687", fontSize: "12px" }}>PHONE NUMBER</p><strong>{customer.phone || "Not provided"}</strong>
          <div style={{ borderTop: "1px solid #EADFEA", marginTop: "18px", paddingTop: "15px" }}>
            <p style={{ color: "#817687", fontSize: "13px" }}>Your account at a glance</p>
            <p><strong>{customerOrders.length}</strong> orders placed</p>
            <p><strong>{favouriteItems.length}</strong> favourite dishes</p>
          </div>
        </div>}

        {view === "orders" && <div>
          <h3 style={{ color: "#493653" }}>Your Order History</h3>
          {customerOrders.length === 0 ? <div style={{ ...accountStyles.card, textAlign: "center" }}><span style={{ fontSize: "28px", color: "#80609A" }}>✧</span><p>No orders yet.</p><p style={{ color: "#817687", fontSize: "13px" }}>Your orders placed using this account will appear here.</p></div> : customerOrders.map((order) => <div key={order.id} style={{ ...accountStyles.card, marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "10px" }}><strong style={{ color: "#493653" }}>Order #{order.id}</strong><strong style={{ color: "#80609A" }}>₹{order.total}</strong></div>
            <p style={{ fontSize: "13px", color: "#817687" }}>{order.date || "Recent order"}</p>
            <p style={{ fontSize: "13px" }}>{order.items.join(", ")}</p>
            <span style={{ fontSize: "11px", color: "#247343" }}>Received · Demo</span>
          </div>)}
        </div>}

        {view === "favorites" && <div>
          <h3 style={{ color: "#493653" }}>Your Favourite Dishes</h3>
          {favouriteItems.length === 0 ? <div style={{ ...accountStyles.card, textAlign: "center" }}><span style={{ fontSize: "28px", color: "#80609A" }}>♡</span><p>No favourites saved yet.</p><p style={{ color: "#817687", fontSize: "13px" }}>Tap the heart on any menu item to save it here.</p></div> : favouriteItems.map((item) => <div key={item.id} style={{ display: "flex", gap: "12px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #EEE7F1" }}>
            <img src={item.image} alt={item.name} style={{ width: "65px", height: "65px", objectFit: "cover", borderRadius: "9px" }} />
            <div style={{ flex: 1 }}><strong style={{ color: "#493653", fontSize: "14px" }}>{item.name}</strong><p style={{ margin: "5px 0", color: "#80609A" }}>₹{item.price}</p></div>
            <button onClick={() => toggleFavorite(item.id)} style={{ border: 0, background: "transparent", color: "#A94B75", cursor: "pointer", fontSize: "20px" }} aria-label="Remove favourite">♥</button>
          </div>)}
        </div>}

        <button onClick={logout} style={{ ...accountStyles.secondary, width: "100%", marginTop: "22px", color: "#A94B55" }}>Logout ↗</button>
      </>}
      <p style={{ textAlign: "center", marginTop: "20px" }}><button onClick={onClose} style={{ border: 0, background: "transparent", color: "#80609A", cursor: "pointer" }}>Close Account</button></p>
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menu, setMenu] = useState(initialMenu);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [reservationSent, setReservationSent] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [orders, setOrders] = useState([]);
  const [customer, setCustomerState] = useState(() => readStorage("ll_current_customer", null));
  const [accounts, setAccounts] = useState(() => readStorage("ll_customer_accounts", []));
  const [favorites, setFavorites] = useState(() => readStorage("ll_favorite_dishes", []));

  const setCustomer = (value) => {
    setCustomerState(value);
    if (value) localStorage.setItem("ll_current_customer", JSON.stringify(value));
    else localStorage.removeItem("ll_current_customer");
  };

  const toggleFavorite = (id) => {
    setFavorites((current) => {
      const updated = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      localStorage.setItem("ll_favorite_dishes", JSON.stringify(updated));
      return updated;
    });
  };

  const filteredItems = activeCategory === "All"
    ? menu.filter((item) => item.available)
    : menu.filter((item) => item.category === activeCategory && item.available);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const closeModal = () => {
    setModal("");
    setOrderPlaced(false);
    setReservationSent(false);
  };

  const handleCheckout = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const newOrder = {
      id: Date.now().toString().slice(-6),
      items: cart.map((item) => `${item.name} x ${item.quantity}`),
      total: cartTotal,
      customerName: data.get("customerName"),
      customerEmail: data.get("customerEmail").trim().toLowerCase(),
      date: new Date().toLocaleDateString("en-IN"),
    };
    setOrders((current) => [newOrder, ...current]);
    setOrderPlaced(true);
    setCart([]);
  };

  const handleReservation = (event) => {
    event.preventDefault();
    setReservationSent(true);
  };

  const closeMobileMenu = () => setMobileMenu(false);
  const openReservation = () => { setMobileMenu(false); setModal("reservation"); };
  const openCustomerAccount = () => { setMobileMenu(false); setModal("account"); };

  const openAdminLogin = () => {
    setMobileMenu(false);
    setIsAdminLoggedIn(false);
    setAdminOpen(true);
  };

  const handleAdminLogin = (email, password) => {
    if (email === "admin@lavenderleaf.com" && password === "Lavender@123") {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminOpen(false);
  };

  const scrollToMenu = () => {
    setCartOpen(false);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  if (adminOpen && isAdminLoggedIn) {
    return <AdminDashboard menu={menu} setMenu={setMenu} orders={orders} onBack={handleAdminLogout} onLogout={handleAdminLogout} />;
  }

  if (adminOpen) {
    return <AdminLogin onLogin={handleAdminLogin} onBack={() => setAdminOpen(false)} />;
  }

  return (
    <div className="website">
      <div className="announcement"><span>✦</span>A little elegance, served fresh.<span>✦</span></div>

      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMobileMenu}>
          <span className="brand-mark">L</span>
          <span className="brand-name">Lavender Leaf<small>THE ART OF DINING</small></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation" aria-expanded={mobileMenu}>{mobileMenu ? "✕" : "☰"}</button>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Menu", "Gallery", "Reviews", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMobileMenu}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="cart-button" onClick={() => setCartOpen(true)}>Bag <span>{cartCount}</span></button>
          <button className="primary-button nav-reserve" onClick={openReservation}>Reserve a Table</button>
          <button onClick={openCustomerAccount} title="My Account" aria-label="Open customer account" style={{ border: "1px solid #80609A", borderRadius: "30px", padding: "9px 13px", background: "transparent", color: "#80609A", cursor: "pointer", fontSize: "13px", whiteSpace: "nowrap" }}>
            ♙ {customer ? customer.name.split(" ")[0] : "My Account"}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" /><div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow light">AN EXPERIENCE TO REMEMBER</p>
            <h1>Where every<br />meal feels <em>special.</em></h1>
            <p className="hero-description">Thoughtfully crafted flavours, beautiful moments and the warmth of a table shared.</p>
            <div className="hero-buttons"><a href="#menu" className="primary-button">Explore Our Menu <span>↗</span></a><a href="#about" className="text-link light-link">Discover Our Story</a></div>
            <div className="hero-note"><span className="note-line" /><span>GOOD FOOD. BEAUTIFUL MOMENTS.</span></div>
          </div>
          <div className="hero-side-label">EST. WITH LOVE · LAVENDER LEAF</div>
        </section>

        <section className="intro-section" id="about">
          <div className="intro-image-wrap">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000" alt="Elegant restaurant dining table" />
            <div className="image-caption"><span>01 / 03</span><span>A PLACE TO SLOW DOWN</span></div>
          </div>
          <div className="intro-copy">
            <p className="eyebrow">A NOTE FROM OUR KITCHEN</p>
            <h2>More than a meal.<br /><em>A feeling.</em></h2>
            <div className="small-rule" />
            <p>At Lavender Leaf, we believe the finest dining experiences are made of little things — fresh ingredients, thoughtful details, heartfelt hospitality and conversations that last a little longer.</p>
            <p>Our kitchen brings familiar favourites and creative flavours together, creating a place you will always want to return to.</p>
            <a className="underlined-link" href="#menu">Get to know our menu <span>↗</span></a>
            <div className="signature">Lavender Leaf <span>✦</span></div>
          </div>
        </section>

        <section className="promise-strip">
          <div><span>✦</span><p>Fresh Ingredients</p></div><div><span>✧</span><p>Thoughtful Cooking</p></div><div><span>❋</span><p>Warm Hospitality</p></div><div><span>✦</span><p>Beautiful Moments</p></div>
        </section>

        <section className="menu-section section-padding" id="menu">
          <div className="section-heading">
            <p className="eyebrow">MADE WITH LOVE, SERVED WITH JOY</p>
            <h2>A taste of <em>something lovely.</em></h2>
            <p>Explore our selection of favourites, prepared fresh for you.</p>
          </div>
          <div className="category-tabs">
            {categories.map((category) => <button key={category} className={activeCategory === category ? "category-tab active" : "category-tab"} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <article className="menu-card" key={item.id}>
                <div className="menu-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="menu-category">{item.category}</span>
                  <button className="quick-add" onClick={() => addToCart(item)} aria-label={`Add ${item.name} to bag`}>+</button>
                  <button onClick={() => toggleFavorite(item.id)} aria-label={favorites.includes(item.id) ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`} title={favorites.includes(item.id) ? "Remove from favourites" : "Add to favourites"} style={{ position: "absolute", top: "13px", left: "13px", width: "36px", height: "36px", borderRadius: "50%", border: "none", background: "#FFFFFF", color: favorites.includes(item.id) ? "#B24D75" : "#80609A", fontSize: "21px", cursor: "pointer", boxShadow: "0 3px 12px rgba(0,0,0,0.12)", zIndex: 2 }}>{favorites.includes(item.id) ? "♥" : "♡"}</button>
                </div>
                <div className="menu-card-info">
                  <div><h3>{item.name}</h3><p>{item.description}</p></div>
                  <div className="menu-card-bottom"><strong>₹{item.price}</strong><button onClick={() => addToCart(item)}>Add to bag <span>+</span></button></div>
                </div>
              </article>
            ))}
          </div>
          <p className="menu-note">A little something for every craving. <span>✦</span></p>
        </section>

        <section className="feature-section">
          <div className="feature-photo" />
          <div className="feature-copy">
            <p className="eyebrow light">THE LAVENDER LEAF EXPERIENCE</p>
            <h2>Good food is<br />better when <em>shared.</em></h2>
            <p>Whether it is a quiet catch-up, a family celebration or a spontaneous evening out, we have a seat waiting for you.</p>
            <button className="outline-button" onClick={openReservation}>Find Your Table <span>↗</span></button>
          </div>
        </section>

        <section className="gallery-section section-padding" id="gallery">
          <div className="section-heading"><p className="eyebrow">LITTLE MOMENTS, BEAUTIFULLY CAPTURED</p><h2>A glimpse of <em>our world.</em></h2><p>Come for the food. Stay for the feeling.</p></div>
          <div className="gallery-grid">{galleryImages.map((image, index) => <div className={`gallery-item gallery-${index + 1}`} key={image}><img src={image} alt={`Lavender Leaf restaurant gallery ${index + 1}`} loading="lazy" /></div>)}</div>
        </section>

        <section className="reviews-section section-padding" id="reviews">
          <div className="section-heading"><p className="eyebrow">KIND WORDS FROM OUR GUESTS</p><h2>Stories shared <em>around the table.</em></h2></div>
          <div className="review-grid">
            <article className="review-card"><div className="stars">★★★★★</div><p>“A lovely ambience, delicious food and such thoughtful presentation. It made our evening feel special.”</p><div className="review-person"><span>AS</span><div><strong>A happy guest</strong><small>DINING EXPERIENCE</small></div></div></article>
            <article className="review-card featured-review"><div className="stars">★★★★★</div><p>“Beautiful interiors and a menu that has something for everyone. Definitely a place to revisit.”</p><div className="review-person"><span>MK</span><div><strong>A happy guest</strong><small>DINING EXPERIENCE</small></div></div></article>
            <article className="review-card"><div className="stars">★★★★★</div><p>“The perfect spot for a relaxed dinner. Loved the atmosphere, the flavours and the service.”</p><div className="review-person"><span>RP</span><div><strong>A happy guest</strong><small>DINING EXPERIENCE</small></div></div></article>
          </div>
          <p className="review-disclaimer">Sample testimonials for website preview. Replace with genuine guest reviews before publishing.</p>
        </section>

        <section className="reservation-banner">
          <div><p className="eyebrow light">YOUR TABLE IS WAITING</p><h2>Make room for<br /><em>a lovely evening.</em></h2></div>
          <button className="outline-button" onClick={openReservation}>Book a Table <span>↗</span></button>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand footer-logo" href="#home"><span className="brand-mark">L</span><span className="brand-name">Lavender Leaf<small>THE ART OF DINING</small></span></a><p>A little elegance, a lot of heart.<br />We look forward to welcoming you.</p></div>
          <div className="footer-column"><h4>EXPLORE</h4><a href="#about">Our Story</a><a href="#menu">The Menu</a><a href="#gallery">Gallery</a><a href="#reviews">Guest Stories</a></div>
          <div className="footer-column"><h4>VISIT US</h4><p>Add your restaurant address</p><p>Add your city and PIN code</p><p>Add your opening hours</p></div>
          <div className="footer-column"><h4>GET IN TOUCH</h4><p>Add your phone number</p><p>Add your email address</p><button className="footer-reserve" onClick={openReservation}>Make a reservation ↗</button></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Lavender Leaf. All rights reserved.</span><span>MADE WITH CARE <b>✦</b></span><a href="#home">BACK TO TOP ↑</a></div>
        <div style={{ textAlign: "center", padding: "15px" }}><button onClick={openAdminLogin} style={{ background: "transparent", border: "1px solid #80609A", color: "#80609A", borderRadius: "20px", padding: "8px 18px", cursor: "pointer", fontSize: "12px" }}>Admin Dashboard ↗</button></div>
      </footer>

      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}>
        <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
          <div className="drawer-heading"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your Bag <span>({cartCount})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close shopping bag">×</button></div>
          {cart.length === 0 ? <div className="empty-cart"><span>✧</span><h3>Your bag is waiting.</h3><p>Add something lovely from our menu.</p><button className="primary-button" onClick={scrollToMenu}>Explore Menu</button></div> : <>
            <div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-item-info"><h3>{item.name}</h3><strong>₹{item.price}</strong><div className="quantity-control"><button onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}>−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}>+</button></div></div><button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}>×</button></div>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>₹{cartTotal}</strong></div><small>Taxes and any applicable charges are calculated at the restaurant.</small><button className="primary-button full-button" onClick={() => { setCartOpen(false); setModal("checkout"); }}>Continue to Checkout ↗</button></div>
          </>}
        </aside>
      </div>}

      {modal && <div className="overlay modal-overlay" onClick={closeModal}>
        <div className="modal-card" onClick={(event) => event.stopPropagation()}>
          <button className="close-button modal-close" onClick={closeModal} aria-label="Close dialog">×</button>

          {modal === "account" && <CustomerAccount customer={customer} setCustomer={setCustomer} accounts={accounts} setAccounts={setAccounts} orders={orders} menu={menu} favorites={favorites} toggleFavorite={toggleFavorite} onClose={closeModal} />}

          {modal === "reservation" && (reservationSent ? <div className="success-state"><span>✦</span><p className="eyebrow">THANK YOU</p><h2>Your request is received.</h2><p>This is a demo reservation form. A real booking service must be connected to confirm reservations.</p><button className="primary-button" onClick={closeModal}>Lovely, thank you</button></div> : <>
            <p className="eyebrow">A TABLE FOR YOU</p><h2>Make a <em>reservation.</em></h2><p className="modal-intro">Tell us a little about your visit.</p>
            <form className="modal-form" onSubmit={handleReservation}>
              <label>Your name<input type="text" required placeholder="Full name" defaultValue={customer?.name || ""} /></label>
              <label>Email address<input type="email" required placeholder="you@example.com" defaultValue={customer?.email || ""} /></label>
              <div className="form-row"><label>Date<input type="date" required min={new Date().toISOString().split("T")[0]} /></label><label>Time<input type="time" required /></label></div>
              <label>Number of guests<select defaultValue="2"><option value="1">1 Guest</option><option value="2">2 Guests</option><option value="3">3 Guests</option><option value="4">4 Guests</option><option value="5">5 Guests</option><option value="6">6 Guests</option><option value="7">7+ Guests</option></select></label>
              <label>Special request<textarea placeholder="Anything we should know? (optional)" rows="3" /></label>
              <button className="primary-button full-button" type="submit">Send Reservation Request ↗</button>
            </form>
          </>)}

          {modal === "checkout" && (orderPlaced ? <div className="success-state"><span>✦</span><p className="eyebrow">ORDER RECEIVED</p><h2>Thank you for choosing us.</h2><p>This is a front-end demo. No real order or payment has been processed.</p><button className="primary-button" onClick={closeModal}>Continue Exploring</button></div> : <>
            <p className="eyebrow">ALMOST THERE</p><h2>Complete your <em>order.</em></h2><p className="modal-intro">Your subtotal is ₹{cartTotal}.</p>
            <form className="modal-form" onSubmit={handleCheckout}>
              <label>Your name<input name="customerName" type="text" required placeholder="Full name" defaultValue={customer?.name || ""} /></label>
              <label>Phone number<input type="tel" required pattern="[0-9+ -]{8,15}" placeholder="Phone number" defaultValue={customer?.phone || ""} /></label>
              <label>Email address<input name="customerEmail" type="email" required placeholder="you@example.com" defaultValue={customer?.email || ""} /></label>
              <label>Order notes<textarea rows="3" placeholder="Any special instructions? (optional)" /></label>
              <button className="primary-button full-button" type="submit" disabled={cart.length === 0}>Place Demo Order · ₹{cartTotal}</button>
              <small className="form-disclaimer">Demo only — no payment will be collected.</small>
            </form>
          </>)}
        </div>
      </div>}
    </div>
  );
}

export default App;
