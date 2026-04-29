'use client';

import TopMenu from '@/components/layout/TopMenu';
import LogoBox from '@/components/LogoBox';
import useToggle from '@/hooks/useToggle';
import { Button, Collapse } from 'react-bootstrap';
const Header = () => {
  const {
    isTrue: isOpen,
    toggle
  } = useToggle();
  return <>
      <header>
        <nav className="navbar navbar-expand-lg topnav-menu z-10 navbar-dark">
          <div className="container">
            <LogoBox />
            <button onClick={toggle} className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#topnav-menu-content" aria-controls="topnav-menu-content" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" />
            </button>
            <Collapse in={isOpen} className="navbar-collapse">
              <div>
                <TopMenu />
                <ul className="navbar-nav align-items-lg-center d-flex">
                  <li className="nav-item ms-2">
                    <Button variant="white" className="text-white btn-sm" href="">
                      Download
                    </Button>
                  </li>
                </ul>
              </div>
            </Collapse>
          </div>
        </nav>
      </header>
    </>;
};
export default Header;