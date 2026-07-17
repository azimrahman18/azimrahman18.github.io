import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Cursor } from './Cursor';
import { Footer } from './Footer';
import { Nav } from './Nav';
export function PageShell({ showLoader = false }) {
    const location = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);
    return (<>
      <Cursor />
      <Nav />
      <main>
        <Outlet context={{ showLoader }}/>
      </main>
      <Footer />
    </>);
}
