import { Component } from 'react'

/** Shows a calm fallback instead of a blank page if something unexpected breaks. */
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.error(error)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <main className="fallback" role="alert">
        <p className="kicker">Our apologies</p>
        <h1 className="display">Something went astray.</h1>
        <p className="body-copy">Please refresh the page to open the invitation again.</p>
        <button type="button" className="btn" onClick={() => window.location.reload()}>
          Refresh
        </button>
      </main>
    )
  }
}
