function Footer() {
  return (
    <footer
      style={{
        background: "#ff7bab",
        color: "#fff",
        padding: "30px 20px",
        textAlign: "center"
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <img
          src="baby-palace-logo.png"
          alt="Baby Palace Logo"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            marginBottom: "10px"
          }}
        />
        <h1 style={{ margin: "5px 0" }}>Baby Palace</h1>
        <p style={{ margin: "5px 0" }}>Your Trusted Baby Products Store</p>
        <p style={{ margin: "5px 0" }}>Email: support@babypalace.com</p>
        <p style={{ margin: "5px 0" }}>Phone: +91 98765 43210</p>
        <p style={{ margin: "5px 0" }}>123 Baby Street, Kochi, India</p>
      </div>
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.3)",
          paddingTop: "10px"
        }}
      >
        <p style={{ margin: 0 }}>© 2025 Baby Palace. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
