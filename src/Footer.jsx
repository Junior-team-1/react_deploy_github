const Footer = ({ length }) => {
  return (
    <footer className="app-footer">
      <p className="footer-text">{length} List {length === 1 ? "Item" : "Items"}</p>
    </footer>
  );
};

export default Footer;