import "./Topbar.css"

const Topbar = () => {
  return (
    <header className="topbar">
      <span>Products</span>

      <div className="user">
        <img src="https://i.pravatar.cc/40" alt="" />
        <div>
          <h4>Moni Roy</h4>
          <p>/Admin</p>
        </div>
      </div>
    </header>
  )
}

export default Topbar
