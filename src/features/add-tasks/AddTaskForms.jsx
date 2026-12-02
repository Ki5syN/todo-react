import { useContext, useState } from "react";
import Button from "@/shared/ui/Button";
import Field from "@/shared/ui/Field";
import { ActionsContext } from "@/entities/todo";
import styles from "@/app/styles/Form.module.scss";

const AddTaskForms = () => {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const { addTask, newTaskInputRef } = useContext(ActionsContext);

  const clearNewTaskTitle = newTaskTitle.trim();

  const [error, setError] = useState("");

  const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0;

  const onSubmit = (event) => {
    event.preventDefault();
    if (!isNewTaskTitleEmpty) {
      addTask(clearNewTaskTitle, () => setNewTaskTitle(""));
    }
  };

  const onInput = (event) => {
    const { value } = event.target;
    const clearValue = value.trim().length;
    const hasOnlySpaces = value.length > 0 && clearValue === 0;

    setNewTaskTitle(value);
    setError(hasOnlySpaces ? "The task cannot be empty" : "");
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Field
        className={styles.field}
        label="New task title"
        id="new-task"
        value={newTaskTitle}
        error={error}
        onInput={onInput}
        ref={newTaskInputRef}
      />
      <Button type="submit" isDisabled={isNewTaskTitleEmpty}>
        Add
      </Button>
    </form>
  );
};

export default AddTaskForms;
