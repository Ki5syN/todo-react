import { memo, useContext } from "react";
import { ToDoItem, StateContext } from "@/entities/todo";
import styles from "./ToDoList.module.scss";

const ToDoList = () => {
  const { tasks, filteredTasks } = useContext(StateContext);

  const hasTasks = tasks.length > 0;
  const isEmptyFilteredTasks = filteredTasks?.length === 0;

  if (!hasTasks) {
    return <div className={styles.emptyMessage}>There are no tasks yet</div>;
  }

  if (hasTasks && isEmptyFilteredTasks) {
    return <div className={styles.emptyMessage}>Tasks not found</div>;
  }

  return (
    <ul className={styles.list}>
      {(filteredTasks ?? tasks).map((task) => (
        <ToDoItem
          key={task.id}
          className={styles.item}
          id={task.id}
          title={task.title}
          isDone={task.isDone}
        />
      ))}
    </ul>
  );
};

export default memo(ToDoList);
