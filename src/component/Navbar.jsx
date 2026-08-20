import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faSearch } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ authenticate, setAuthenticate }) => {
  const menuList = ["여성", "Divided", "남성", "신생아 / 유아", "아동", "H&M home"]
  const navigate = useNavigate()

  const search = (event) => {
    if (event.key === "Enter") {
      const keyword = event.target.value

      if (keyword.trim() !== "") {
        navigate(`/?q=${keyword}`)
      }
    }
  }

  const handleLogout = () => {
    setAuthenticate(false)
    navigate("/")
  }

  return (
    <div className="navbar">

      {/* 로그인 */}
      {authenticate ? (
        <button className="login-button" onClick={handleLogout}>
          <FontAwesomeIcon icon={faUser} />
          <span>로그아웃</span>
        </button>
      ) : (
        <Link to="/login" className="login-button">
          <FontAwesomeIcon icon={faUser} />
          <span>로그인</span>
        </Link>
      )}

      {/* H&M 로고 */}
      <div className="nav-section">
        <Link to="/">
          <img
            width={80}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMxxpIksWTphjcvgnFcf59UuoyY8vklxzJE357RDeujA&s=10"
            alt="H&M"
          />
        </Link>
      </div>

      {/* 메뉴 + 검색 */}
      <div className="navbar-bottom">

        <div className="menu-area">
          <ul className="menu-list">
            {menuList.map((menu) => (
              <li key={menu}>{menu}</li>
            ))}
          </ul>
        </div>

        {/* 검색 */}
        <div className="search-box">
          <FontAwesomeIcon icon={faSearch} />

          <input
            type="text"
            placeholder="검색"
            onKeyDown={search}
          />
        </div>

      </div>

    </div>
  )
}

export default Navbar