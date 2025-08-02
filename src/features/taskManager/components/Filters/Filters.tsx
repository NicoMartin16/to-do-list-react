import {
  AlignLeft,
  ArrowDownNarrowWide,
  Calendar,
  Filter,
  List,
  SquareCheckBig,
} from 'lucide-react';

import './Filters.scss';

const Filters = () => {
  return (
    <div className="filter-container">
      <div className="filter">
        <div className="filter__text">
          <Filter size={16} />
          <p>Filter:</p>
        </div>
        <div className="filter__list-options">
          <div className="filter__list-options__item active">
            <List size={16} />
            <p>All</p>
          </div>
          <div className="filter__list-options__item">
            <AlignLeft size={16} />
            <p>Active</p>
          </div>
          <div className="filter__list-options__item">
            <SquareCheckBig size={16} />
            <p>Completed</p>
          </div>
          <div className="filter__list-options__item">
            <div className="point-red"></div>
            <p>High Priority</p>
          </div>
        </div>
      </div>
      <div className="sort">
        <div className="sort__text">
          <ArrowDownNarrowWide size={16} />
          <p>Sort:</p>
        </div>
        <div className="sort__list-options">
          <div className="sort__list-options__item active">
            <Calendar size={16} />
            <p>Due date</p>
          </div>
          <div className="sort__list-options__item">
            <p>Priority</p>
          </div>
          <div className="sort__list-options__item">
            <p>A-Z</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
