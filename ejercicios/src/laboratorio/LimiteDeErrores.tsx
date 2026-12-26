// Un "Error Boundary": atrapa errores de renderizado de sus hijos para que un
// ejercicio a medio terminar no deje toda la app en blanco.
// Lo construirás tú mismo en el Nivel 11 (E29). Por ahora, solo úsalo.
import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

export class LimiteDeErrores extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error en el ejercicio:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="card error-box">
          <h2>💥 El ejercicio lanzó un error</h2>
          <pre>{this.state.error.message}</pre>
          <p className="muted">Revisa la consola del navegador para ver el detalle.</p>
          <button className="btn" onClick={() => this.setState({ error: null })}>
            Reintentar
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
