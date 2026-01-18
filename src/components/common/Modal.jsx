import { useToast } from '../../context/ToastContext'
import Button from './Button'
import './Modal.css'

function Modal() {
    const { modal, closeModal, confirmModal } = useToast()

    if (!modal) return null

    return (
        <div className={`modal-overlay ${modal ? 'active' : ''}`} onClick={closeModal}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">{modal.title}</h3>
                <p className="modal-text">{modal.text}</p>
                <div className="modal-actions">
                    <Button variant="secondary" onClick={closeModal}>Cancel</Button>
                    <Button variant="danger" onClick={confirmModal}>Confirm</Button>
                </div>
            </div>
        </div>
    )
}

export default Modal
