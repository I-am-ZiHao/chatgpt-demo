import './ChatView.css';
import MessageList from './MessageList';
import UserInput from './UserInput';
import type { Message, Chat } from '../type/Message';
import { useChatGPT } from '../hooks/useChatGPT';
import { NEW_CHAT } from '../constants';

interface Props {
  currentChat: Chat;
  setCurrentChat: React.Dispatch<React.SetStateAction<Chat>>;
  setAllChats: React.Dispatch<React.SetStateAction<Chat[]>>;
}

function ChatView({ currentChat, setCurrentChat, setAllChats }: Props) {
  const { sendMessage, isLoading } = useChatGPT();

  const handleSendMessage = async (newMessage: Message) => {
    let updatedChat: Chat;

    if (currentChat.id === NEW_CHAT) {
      const newChat: Chat = {
        id: Date.now().toString(),
        title: newMessage.content || `New Chat`,
        messages: [],
      };
      updatedChat = {
        ...newChat,
        messages: [newMessage],
      };
      setAllChats(prev => [...prev, updatedChat]);
      setCurrentChat(updatedChat);
    } else {
      updatedChat = {
        ...currentChat,
        messages: [...currentChat.messages, newMessage],
      };
      setCurrentChat(updatedChat);
      setAllChats(prev =>
        prev.map(chat => (chat.id === updatedChat.id ? updatedChat : chat))
      );
    }

    const aiResponse = await sendMessage(newMessage.content);

    const chatWithResponse = {
      ...updatedChat,
      messages: [...updatedChat.messages, aiResponse],
    };

    setCurrentChat(chatWithResponse);
    setAllChats(prev =>
      prev.map(chat =>
        chat.id === chatWithResponse.id ? chatWithResponse : chat
      )
    );
  };

  return (
    <div className='chat-view'>
      <MessageList messages={currentChat.messages} isLoading={isLoading} />
      <UserInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}

export default ChatView;
