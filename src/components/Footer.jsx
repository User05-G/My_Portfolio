export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} G. Pramod Reddy. Built with React.</p>
        <a href="#home" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top</a>
      </div>
    </footer>
  )
}
