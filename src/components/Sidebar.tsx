import './Sidebar.css';
import SidebarItem from './SidebarItem';
import type { Chat } from '../type/Message';
import React from 'react';

interface Props {
  allChats: Chat[];
  onChatSelect: (chatId: Chat['id']) => void;
  onCreateNewChat: () => void;
}

function Sidebar({ allChats, onChatSelect, onCreateNewChat }: Props) {
  const [selectedChatId, setSelectedChatId] = React.useState<Chat['id']>();

  const handleChatSelect = (chatId: Chat['id']) => {
    setSelectedChatId(chatId);
    onChatSelect(chatId);
  };

  const handleCreateNewChat = () => {
    setSelectedChatId(undefined);
    onCreateNewChat();
  };

  const sortedChats = React.useMemo(() => {
    return allChats.sort((a, b) =>
      b.id.localeCompare(a.id, undefined, { numeric: true })
    );
  }, [allChats]);

  return (
    <div className='sidebar'>
      <div className='sidebar-header'>
        <button onClick={handleCreateNewChat}>New Chat</button>
      </div>
      {sortedChats.map(chat => (
        <SidebarItem
          key={chat.id}
          title={chat.title}
          isActive={chat.id === selectedChatId}
          onClick={() => handleChatSelect(chat.id)}
        />
      ))}
    </div>
  );
}

export default Sidebar;
