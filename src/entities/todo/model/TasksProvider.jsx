import { useMemo } from "react";
import useTasks from "@/entities/todo/model/useTasks";
import useIncompleteTaskScrolll from "./useIncompleteTaskScrolll";
import { StateContext, ActionsContext } from "./tasksContext";

export const TasksProvider = (props) => {
  const { children } = props;

  const {
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    searchQuery,
    setSearchQuery,
    newTaskInputRef,
    addTask,
    disappearingTaskId,
    appearingTaskId,
  } = useTasks();

  const { firstIncompledTasksRef, firstIncompleteTaskId } =
    useIncompleteTaskScrolll(tasks);

  const state = useMemo(
    () => ({
      tasks,
      filteredTasks,
      searchQuery,
      disappearingTaskId,
      appearingTaskId,
      firstIncompleteTaskId,
    }),
    [
      tasks,
      filteredTasks,
      searchQuery,
      disappearingTaskId,
      appearingTaskId,
      firstIncompleteTaskId,
    ],
  );

  const action = useMemo(
    () => ({
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      setSearchQuery,
      newTaskInputRef,
      addTask,
      firstIncompledTasksRef,
    }),
    [
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      setSearchQuery,
      newTaskInputRef,
      addTask,
      firstIncompledTasksRef,
    ],
  );

  return (
    <StateContext.Provider value={state}>
      <ActionsContext.Provider value={action}>
        {children}
      </ActionsContext.Provider>
    </StateContext.Provider>
  );
};
