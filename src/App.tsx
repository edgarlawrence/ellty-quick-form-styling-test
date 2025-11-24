import React from "react";
import { CheckboxList } from "./component/CheckboxList";

export type Task = {
  id: number;
  label: string;
  checked: boolean;
};

const App: React.FC = () => {
  const [tasks, setTasks] = React.useState<Task[]>([
    { id: 1, label: "Page 1", checked: false },
    { id: 2, label: "Page 2", checked: false },
    { id: 3, label: "Page 3", checked: false },
    { id: 4, label: "Page 4", checked: false },
  ]);

  const allChecked = tasks.length > 0 && tasks.every((t) => t.checked);
  const someChecked = tasks.some((t) => t.checked) && !allChecked;

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, checked: !task.checked } : task
      )
    );
  };

  const toggleAll = () => {
    const newValue = !allChecked;
    setTasks((prev) => prev.map((task) => ({ ...task, checked: newValue })));
  };

  const doneClickHandler = () => {
    const filterCheck = tasks.filter((t) => t.checked).length;
    if (filterCheck < tasks.length) {
      console.log("you still not finish all the task");
    } else {
      console.log("congratulations, you finish all the task");
    }
  };

  return (
    <div className="app">
      <CheckboxList
        tasks={tasks}
        allChecked={allChecked}
        someChecked={someChecked}
        onToggleTask={toggleTask}
        onToggleAll={toggleAll}
        onClick={doneClickHandler}
      />
    </div>
  );
};

export default App;
