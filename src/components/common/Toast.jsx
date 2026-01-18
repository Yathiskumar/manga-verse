import { useToast } from '../../context/ToastContext'
import './Toast.css'

function Toast() {
    const { toasts } = useToast()

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast ${toast.type}`}>
                    {toast.type === 'success' ? '✓' : '✕'}
                    <span>{toast.message}</span>
                </div>
            ))}
        </div>
    )
}

export default Toast
