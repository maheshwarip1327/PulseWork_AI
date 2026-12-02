import { Link } from 'react-router-dom';
import StaggeredMenu from './StaggeredMenu';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'Recipes', ariaLabel: 'View recipes', link: '/recipes' },
  { label: 'Products', ariaLabel: 'View products', link: '/products' },
  { label: 'Carts',ariaLabel: 'View carts',link: '/carts'},
  { label: 'Gallery', ariaLabel: 'View gallery', link: '/gallery' },
  { label: 'Photos', ariaLabel: 'View photos', link: '/photos' },
  { label: 'Users', ariaLabel: 'View users', link: '/users' },
  { label: 'Comments', ariaLabel: 'View Comments', link: '/comments'},
];

function Header() {
  return (
    <header
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '1.25rem 2rem',
        zIndex: 120,
      }}
    >
      <div
        style={{
          position: 'fixed',
          top: '1.25rem',
          right: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          zIndex: 150,
        }}
      >
        <Link
          to="/login"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.55rem 1.05rem',
            borderRadius: '999px',
            background: 'rgba(20, 24, 34, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            fontWeight: 500,
          }}
        >
          Login
        </Link>

        <Link
          to="/register"
          style={{
            color: '#111111',
            textDecoration: 'none',
            padding: '0.55rem 1.2rem',
            borderRadius: '999px',
            background: '#ffffff',
            fontWeight: 600,
          }}
        >
          Register
        </Link>
      </div>

      <StaggeredMenu
        position="left"
        items={menuItems}
        displaySocials={false}
        displayItemNumbering={true}
        menuButtonColor="#ffffff"
        openMenuButtonColor="#111111"
        changeMenuColorOnOpen={true}
        colors={['#1e293b', '#334155']}
        accentColor="#f59e0b"
        closeOnClickAway={true}
      />
    </header>
  );
}

export default Header;