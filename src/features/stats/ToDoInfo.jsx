import { memo, useContext, useMemo } from "react";
import { StateContext, ActionsContext } from "@/entities/todo";
import styles from "./ToDoInfo.module.scss";

const ToDoInfoView = memo(({ total, done, deleteAllTasks, hasTasks }) => {
  return (
    <div className={styles.info}>
      <div className={styles.totalTasks}>
        Done {done} from {total}
      </div>
      {hasTasks && (
        <button
          className={styles.deleteAllButton}
          type="button"
          onClick={deleteAllTasks}
        >
          Delete all
        </button>
      )}
    </div>
  );
});

const ToDoInfo = () => {
  const { tasks } = useContext(StateContext);
  const { deleteAllTasks } = useContext(ActionsContext);

  const total = tasks.length;
  const hasTasks = total > 0;
  const done = useMemo(() => {
    return tasks.filter(({ isDone }) => isDone).length;
  }, [tasks]);

  return (
    <ToDoInfoView
      total={total}
      done={done}
      deleteAllTasks={deleteAllTasks}
      hasTasks={hasTasks}
    />
  );
};

export default ToDoInfo;
