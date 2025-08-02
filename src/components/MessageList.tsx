import './MessageList.css';
import type { Message } from '../type/Message';
import MessageBubble from './MessageBubble';

type Props = {
    messages: Message[];
    isLoading: boolean;
}

function MessageList({ messages, isLoading }: Props) {
    return (
        <div className='message-list'>
            {messages.map((message, index) => (
                <MessageBubble key={index} message={message} />
            ))}
            {isLoading && (
                <div className="message-bubble ai-message">
                    <div className="message-content loading">
                        <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default MessageList; 