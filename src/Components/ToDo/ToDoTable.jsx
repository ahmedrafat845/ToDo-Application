import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../../store/todoSlice";

export default function ToDoTable({ onEdit, onDelete }) {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.todo);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="card">
      <DataTable value={data} stripedRows >
        <Column field="id" header="Id"></Column>
        <Column field="name" header="Name"></Column>
        <Column field="description" header="Description"></Column>
        <Column
          header="Actions"
          body={(rowData) => (
            <div className="d-flex gap-2">
              <Button
                icon="pi pi-pencil"
                severity="warning"
                rounded
                onClick={() => onEdit(rowData)} 
              />
              <Button
                icon="pi pi-trash"
                severity="danger"
                rounded
                onClick={() => onDelete(rowData.id)} 
              />
            </div>
          )}
        />
      </DataTable>
    </div>
  );
}