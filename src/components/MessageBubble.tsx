import type { Message } from '../type/Message';
import './MessageBubble.css';

interface Props {
  message: Message;
}

function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`message-bubble ${isUser ? 'user-message' : 'ai-message'}`}>
      <div className='message-content'>{message.content}</div>
    </div>
  );
}

export default MessageBubble;
