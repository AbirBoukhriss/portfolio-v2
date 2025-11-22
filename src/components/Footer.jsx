export default function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          © {new Date().getFullYear()} My Portfolio. Made with ❤ by{" "}
          <strong>Abir Boukhris</strong>
        </div>

        <div style={{ opacity: 0.8 }}>GitHub · LinkedIn · Email</div>
      </div>
    </footer>
  );
}
