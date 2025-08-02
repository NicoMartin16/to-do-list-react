import Filters from '@/features/taskManager/components/Filters/Filters';
import Header from '@/features/taskManager/components/Header/Header';
import Tasks from '@/features/taskManager/components/Tasks/Tasks';

const TaskBoard: React.FC = () => {
  return (
    <div className="task_board">
      <Header />
      <Filters />
      <Tasks />
    </div>
  );
};

export default TaskBoard;
