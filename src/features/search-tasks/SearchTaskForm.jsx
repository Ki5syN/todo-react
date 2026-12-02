import { useContext, memo } from "react";
import Field from "@/shared/ui/Field";
import { StateContext, ActionsContext } from "@/entities/todo";
import styles from "@/app/styles/Form.module.scss";

const SearchTaskFormView = memo(({ searchQuery, setSearchQuery }) => {
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <Field
        className={styles.field}
        label="Search task"
        id="search-task"
        type="search"
        value={searchQuery}
        onInput={(event) => {
          setSearchQuery(event.target.value);
        }}
      />
    </form>
  );
});

const SearchTaskForm = () => {
  const { searchQuery } = useContext(StateContext);
  const { setSearchQuery } = useContext(ActionsContext);

  return (
    <SearchTaskFormView
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
    />
  );
};

export default SearchTaskForm;
