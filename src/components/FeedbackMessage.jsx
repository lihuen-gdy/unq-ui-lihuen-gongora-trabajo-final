import './FeedbackMessage.css';

/** Reserva su altura para que el formulario no "salte" al aparecer un error. */
export default function FeedbackMessage({ feedback }) {
  return (
    <div className="feedback" role="alert">
      {feedback && <p className="feedback__text">{feedback.message}</p>}
    </div>
  );
}
