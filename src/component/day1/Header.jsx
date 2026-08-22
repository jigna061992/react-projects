function Header() {
  return (
    <div style={{ backgroundColor: 'skyblue', padding: '16px' }}>
      <ul style={{ display: 'flex', gap: '24px', listStyle: 'none' , color:'white' }}>
        <li>Home</li>
        <li>About Us</li>
        <li>Contact Us</li>
        <li>Register now</li>
      </ul>
    </div>
  );
}

export default Header;