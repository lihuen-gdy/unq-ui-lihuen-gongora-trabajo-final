import './FeedbackMessage.css';

export default function FeedbackMessage({ feedback }) {
  return (
    <div className="feedback" role="alert">
      {feedback && <p className="feedback__text">{feedback.message}</p>}
    </div>
  );
}
