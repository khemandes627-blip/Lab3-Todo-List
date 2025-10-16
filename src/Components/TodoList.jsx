import React, { useState } from 'react';
import './TodoList.css'; 

const TodoList = () => {
  
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState('');
  const [listInputs, setListInputs] = useState({}); 

  
  const handleAddTodo = () => {
    if (headingInput.trim() !== '') {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput('');
    }
  }
  const handleDeleteTodo = (index) => {
    const updatedTodos = [...todos];
    updatedTodos.splice(index, 1);
    setTodos(updatedTodos);
  };

  
  const handleAddListItem = (index) => {
    const input = listInputs[index]?.trim();
    if (input) {
      const updatedTodos = [...todos];
      updatedTodos[index].lists.push(input);
      setTodos(updatedTodos);
      setListInputs({ ...listInputs, [index]: '' });
    }
  };

  return (
    <div className="todo-container">
      
      <div className="title">Todo List</div>

      
      <div className="input-container">
        <input
          type="text"
          className="heading-input"
          placeholder="Enter heading"
          value={headingInput}
          onChange={(e) => setHeadingInput(e.target.value)}
        />
        <button className="delete-button-heading" onClick={handleAddTodo}>
          Add Heading
        </button>
      </div>

      
      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <div className="heading_todo">
              <h3>{todo.heading}</h3>
              <button
                className="delete-button"
                onClick={() => handleDeleteTodo(index)}
              >
                Delete Heading
              </button>
            </div>

            
            <div className="list-item">
              <input
                type="text"
                className="list-input"
                placeholder="Add to list"
                value={listInputs[index] || ''}
                onChange={(e) =>
                  setListInputs({ ...listInputs, [index]: e.target.value })
                }
              />
              <button
                className="add-list-button"
                onClick={() => handleAddListItem(index)}
              >
                Add to List
              </button>
            </div>

            <ul>
              {todo.lists.map((item, itemIndex) => (
                <li key={itemIndex} className="todo_inside_list">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
