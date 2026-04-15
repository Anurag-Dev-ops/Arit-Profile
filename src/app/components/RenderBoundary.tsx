import { Component, type ErrorInfo, type ReactNode } from 'react'

interface RenderBoundaryProps {
  label: string
  children: ReactNode
}

interface RenderBoundaryState {
  hasError: boolean
  message: string
}

export class RenderBoundary extends Component<RenderBoundaryProps, RenderBoundaryState> {
  state: RenderBoundaryState = {
    hasError: false,
    message: '',
  }

  static getDerivedStateFromError(error: Error): RenderBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unknown render error',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[RenderBoundary:${this.props.label}]`, error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <section
        style={{
          minHeight: '40vh',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          background: '#050505',
        }}
      >
        <div
          style={{
            width: 'min(100%, 640px)',
            border: '1px solid rgba(255,87,34,0.35)',
            borderRadius: 8,
            background: 'rgba(255,255,255,0.02)',
            padding: '1.25rem',
            color: '#f0ede8',
            fontFamily: "'Montserrat', sans-serif",
          }}
        >
          <div
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#ff5722',
              marginBottom: '0.75rem',
            }}
          >
            Section Render Error
          </div>
          <div
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
            }}
          >
            {this.props.label}
          </div>
          <div
            style={{
              fontSize: '0.92rem',
              lineHeight: 1.6,
              color: 'rgba(240,237,232,0.78)',
            }}
          >
            {this.state.message}
          </div>
        </div>
      </section>
    )
  }
}
