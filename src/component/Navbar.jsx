import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faSearch } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const menuList = ["여성", "Divided", "남성", "신생아 / 유아", "아동", "H&M home"]

  return (
    <div>
      <Link to="/login" className="login-button">
        <FontAwesomeIcon icon={faUser} />
        <div>로그인</div>
      </Link>

      <div className="nav-section">
        <img
          width={100}
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMxxpIksWTphjcvgnFcf59UuoyY8vklxzJE357RDeujA&s=10"
        />
      </div>

      <div className="menu-area">
        <ul className="menu-list">
          {menuList.map((menu) => (
            <li key={menu}>{menu}</li>
          ))}
        </ul>

        <div className="search-box">
          <FontAwesomeIcon icon={faSearch} />
          <input type="text" placeholder="검색" />
        </div>
      </div>
    </div>
  )
}

export default Navbar