

function Footer() {
  const currentYear = new Date().getFullYear(); // Gets 2026
  
  return (
    <footer className="bg-gray-800 text-white text-center py-6">
      <p>&copy; {currentYear} Fix Everything. All rights reserved.</p>
    </footer>
  );
}

export default Footer;