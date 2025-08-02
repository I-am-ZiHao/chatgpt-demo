import React from 'react';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import './App.css';
import type { Chat } from './type/Message';
import { NEW_CHAT } from './constants';

const defaultChat: Chat = {
  id: NEW_CHAT,
  title: 'NewChat',
  messages: [],
};

function App() {
  const [allChats, setAllChats] = React.useState<Chat[]>([]);
  const [currentChat, setCurrentChat] = React.useState<Chat>(defaultChat);

  const handleChatSelect = (chatId: Chat['id']) => {
    setCurrentChat(allChats.find(chat => chat.id === chatId) || defaultChat);
  };

  const handleCreateNewChat = () => {
    setCurrentChat(defaultChat);
  };

  return (
    <div className='App'>
      <div className='chat-layout'>
        <Sidebar
          allChats={allChats}
          onChatSelect={handleChatSelect}
          onCreateNewChat={handleCreateNewChat}
        />
        <ChatView
          currentChat={currentChat}
          setCurrentChat={setCurrentChat}
          setAllChats={setAllChats}
        />
      </div>
    </div>
  );
}

export default App;
