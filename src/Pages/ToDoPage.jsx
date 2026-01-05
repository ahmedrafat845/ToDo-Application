import ToDoTable from "../Components/ToDo/ToDoTable";
import FormToDo from "../Components/ToDo/FormToDo";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../store/todoSlice";

export default function ToDoPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const dispatch = useDispatch();

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTodo(null);
  };

  const handleOpenCreate = () => {
    setEditingTodo(null);
    setShowForm(true);
  };

  const handleOpenEdit = (todo) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  const handleDelete = (id) => {
  
      dispatch(deleteTodo(id));
  };

  return (
    <div className="container">
     <div className="row">
      <div className="col-md-12">
         <button className="btn btn-success my-3" onClick={handleOpenCreate}>
        Create Todo
      </button>

      <ToDoTable onEdit={handleOpenEdit} onDelete={handleDelete} />

      <FormToDo
        show={showForm}
        onClose={handleCloseForm}
        editingTodo={editingTodo} 
      />
      </div>
     </div>
    </div>
  );
}
