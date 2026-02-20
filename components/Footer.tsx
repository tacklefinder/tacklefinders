export default function Footer() {
  return (
    <footer style={{ marginTop: 60, paddingTop: 20, borderTop: "1px solid #eee" }}>
      <div style={{ fontSize: 13, opacity: 0.8, lineHeight: 1.7 }}>
        <div>© {new Date().getFullYear()} TackleFinders</div>
        <div>
          Contact: <a href="mailto:tacklefinders3@gmail.com">tacklefinders3@gmail.com</a>
        </div>
        <div style={{ marginTop: 6, opacity: 0.7 }}>
          Affiliate disclosure: Some links may be affiliate links.
        </div>
      </div>
    </footer>
  );
}
