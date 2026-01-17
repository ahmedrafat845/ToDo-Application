import { useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, fetchTodos } from "../../store/todoSlice";
import style from "./todo.module.css";
import { openEditForm } from "../../store/formSlice";

export default function ToDoTable() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.todo);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (loading)
    return (
      <>
        <div className="d-flex justify-content-center align-items-center pt-5 mt-5">
          <i
            className={`${style.loadingIcon} pi pi-spin pi-spinner`}
            style={{ fontSize: "2rem" }}
          ></i>
        </div>
      </>
    );

  if (error) return <p>{error}</p>;

  return (
    <div className={`${style.allTable} card`}>
      <DataTable value={data} stripedRows className={`${style.table}`}>
        <Column field="id" header="Id"></Column>
        <Column field="name" header="Name"></Column>
        <Column field="description" header="Description"></Column>
        <Column
          header="Actions"
          body={(rowData) => (
            <div className="d-flex gap-2">
              <Button
                className={`${style.editBtn}`}
                icon="pi pi-pencil"
                onClick={() => dispatch(openEditForm(rowData))}
              />
              <Button
                className={`${style.deleteBtn}`}
                icon="pi pi-trash"
                onClick={() => dispatch(deleteTodo(rowData.id))}
              />
            </div>
          )}
        />
      </DataTable>
    </div>
  );
}
