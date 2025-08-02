import { Plus, SquareCheckBig } from 'lucide-react';

import './Header.scss';

const Header = () => {
  return (
    <header>
      <div className="header">
        <div className="header__task-progress">
          <div className="header__icon-container">
            <SquareCheckBig className="header__icon-check" size={28} />
          </div>
          <div className="header__task-progress-info">
            <p className="title">TaskMaster</p>
            <p className="progress">0 of 18 tasks complete (0%)</p>
          </div>
        </div>
        <button className="button-new-task">
          <Plus />
          New Task
        </button>
      </div>
    </header>
  );
};

export default Header;
