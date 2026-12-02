import { useContext } from "react";
import AddTaskForms from "@/features/add-tasks";
import SearchTaskForm from "@/features/search-tasks";
import ToDoInfo from "@/features/stats";
import { ToDoList } from "@/entities/todo";
import Button from "@/shared/ui/Button";
import { ActionsContext } from "@/entities/todo";
import styles from "./Todo.module.scss";

const ToDo = () => {
  const { firstIncompledTasksRef } = useContext(ActionsContext);
  return (
    <div className={styles.todo}>
      <h1 className={styles.title}>To Do List</h1>
      <AddTaskForms />
      <SearchTaskForm />
      <ToDoInfo />
      <Button
        onClick={() =>
          firstIncompledTasksRef?.current.scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        {" "}
        Show first incomplit tasks
      </Button>
      <ToDoList />
    </div>
  );
};

export default ToDo;
