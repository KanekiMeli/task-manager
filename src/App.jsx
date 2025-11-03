import React, { useState } from 'react';
import { format } from 'date-fns';
import { Plus, Trash2, Edit, Calendar, Save, X } from 'lucide-react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [deadline, setDeadline] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDeadline, setEditDeadline] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask.trim(),
        deadline: deadline || null,
        completed: false,
        createdAt: new Date()
      };
      setTasks([...tasks, task]);
      setNewTask('');
      setDeadline('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
    setEditDeadline(task.deadline || '');
  };

  const saveEdit = () => {
    setTasks(tasks.map(task =>
      task.id === editingId
        ? { ...task, text: editText, deadline: editDeadline || null }
        : task
    ));
    setEditingId(null);
    setEditText('');
    setEditDeadline('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditDeadline('');
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      return format(new Date(dateString), 'dd.MM.yyyy HH:mm');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Менеджер задач</h1>
          <p>dir. by Vasiliy Mohov</p>
        </header>

        <div className="main-content">
          <div className="add-task-section">
            <div className="input-group">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Введите новую задачу..."
                className="task-input"
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
              />
              <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="deadline-input"
              />
              <button onClick={addTask} className="add-button">
                <Plus size={20} />
                Добавить
              </button>
            </div>
          </div>

          <div className="tasks-section">
            <h2>Список задач ({tasks.length})</h2>
            
            {tasks.length === 0 ? (
              <div className="empty-state">
                <p>Нет задач. Добавьте первую задачу!</p>
              </div>
            ) : (
              <div className="tasks-list">
                {tasks.map(task => (
                  <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    {editingId === task.id ? (
                      <div className="edit-mode">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="edit-input"
                        />
                        <input
                          type="datetime-local"
                          value={editDeadline}
                          onChange={(e) => setEditDeadline(e.target.value)}
                          className="edit-deadline"
                        />
                        <div className="edit-actions">
                          <button onClick={saveEdit} className="save-btn">
                            <Save size={16} />
                          </button>
                          <button onClick={cancelEdit} className="cancel-btn">
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="task-content">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleComplete(task.id)}
                            className="checkbox"
                          />
                          <div className="task-text">
                            <span>{task.text}</span>
                            {task.deadline && (
                              <div className="deadline">
                                <Calendar size={14} />
                                <span>{formatDate(task.deadline)}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="task-actions">
                          <button
                            onClick={() => startEditing(task)}
                            className="edit-btn"
                            title="Редактировать"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="delete-btn"
                            title="Удалить"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {tasks.length > 0 && (
            <div className="stats">
              <p>
                Всего: {tasks.length} | 
                Выполнено: {tasks.filter(t => t.completed).length} | 
                Осталось: {tasks.filter(t => !t.completed).length}
              </p>
            </div>
          )}
        </div>

        <footer className="footer">
          <p>Mohov production</p>
        </footer>
      </div>
    </div>
  );
}

export default App;