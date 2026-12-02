import { useRef } from "react";

const useIncompleteTaskScrolll = (tasks) => {
  const firstIncompledTasksRef = useRef(null);
  const firstIncompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id;

  return {
    firstIncompledTasksRef,
    firstIncompleteTaskId,
  };
};

export default useIncompleteTaskScrolll;
