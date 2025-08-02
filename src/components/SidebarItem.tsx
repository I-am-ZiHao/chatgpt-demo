import './SidebarItem.css';

interface Props {
  title: string;
  isActive?: boolean;
  onClick?: () => void;
}

function SidebarItem({ title, isActive = false, onClick }: Props) {
  return (
    <div
      className={`sidebar-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className='sidebar-item-content'>
        <div className='sidebar-item-title'>{title}</div>
      </div>
    </div>
  );
}

export default SidebarItem;
