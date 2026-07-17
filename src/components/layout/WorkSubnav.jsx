import { Link, NavLink } from 'react-router-dom';
import { workNav } from '../../data/site';
export function WorkSubnav() {
    return (<nav className="work-subnav" aria-label="Work sections">
      {workNav.map((item) => (<NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
          {item.label}
        </NavLink>))}
      <Link to="/work" className="work-subnav-all">
        All Work
      </Link>
    </nav>);
}
