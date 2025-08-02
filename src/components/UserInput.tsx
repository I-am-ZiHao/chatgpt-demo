import React from 'react';
import './UserInput.css';
import type { Message } from '../type/Message';

interface Props {
  onSendMessage: (message: Message) => void;
  disabled?: boolean;
}

function UserInput({ onSendMessage, disabled = false }: Props) {
  const [inputText, setInputText] = React.useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      setInputText(e.target.value);
    }
  };

  const handleSendClick = () => {
    if (inputText.trim() && !disabled) {
      const newMessage: Message = {
        content: inputText.trim(),
        role: 'user',
      };
      onSendMessage(newMessage);
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !disabled) {
      handleSendClick();
    }
  };

  return (
    <div className='user-input'>
      <input
        type='text'
        placeholder='Type your message...'
        className='message-input'
        value={inputText}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
      <button
        className='send-button'
        onClick={handleSendClick}
        disabled={disabled}
      >
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='white'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path d='M2.01 21L23 12 2.01 3 2 10l15 2-15 2z' fill='currentColor' />
        </svg>
      </button>
    </div>
  );
}

export default UserInput;
