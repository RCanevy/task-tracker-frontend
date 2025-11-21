export default function Layout({ children }) {
    return (
      <div className="app-root">
        <div className="app-container">
          <header className="app-header">
            <div>
              <h1>Task Tracker</h1>
              <span>React frontend consuming your REST API</span>
            </div>
            <span>{new Date().toLocaleDateString()}</span>
          </header>
          {children}
        </div>
      </div>
    );
  }
  