import { Component } from 'react'

/**
 * Error boundary to isolate WebGL / Three.js rendering failures from the rest of the UI.
 */
export class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }

    return this.props.children
  }
}
