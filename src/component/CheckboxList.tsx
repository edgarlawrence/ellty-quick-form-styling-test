import React from "react";

type Task = {
  id: number;
  label: string;
  checked: boolean;
};

type Props = {
  tasks: Task[];
  allChecked: boolean;
  someChecked: boolean;
  onToggleAll: () => void;
  onToggleTask: (id: number) => void;
  onClick: () => void;
};

export const CheckboxList: React.FC<Props> = ({
  tasks,
  allChecked,
  someChecked,
  onToggleAll,
  onToggleTask,
  onClick,
}) => {
  return (
    <div className="checkbox-card">
      <div className="checkbox-header">
        <label className="checkbox-label">
          <span>All Pages</span>
          <input
            className="custom-checkbox"
            type="checkbox"
            checked={allChecked}
            ref={(input) => {
              if (input) input.indeterminate = someChecked;
            }}
            onChange={onToggleAll}
          />
        </label>{" "}
      </div>

      <div className="separator" />

      <ul className="checkbox-list">
        {tasks.map((task) => (
          <li key={task.id} className="checkbox-item">
            <label className="checkbox-label">
              <span>{task.label}</span>
              <input
                className="custom-checkbox"
                type="checkbox"
                checked={task.checked}
                onChange={() => onToggleTask(task.id)}
              />
            </label>
          </li>
        ))}
      </ul>

      <div className="separator" />

      <p className="checkbox-footer">
        <button onClick={onClick} className="done-btn">
          {" "}
          Done{" "}
        </button>
      </p>
    </div>
  );
};
