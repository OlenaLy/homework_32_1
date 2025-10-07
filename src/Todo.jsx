import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Container, Typography, Button, Input } from "@mui/material";
import { addTodo } from "./redux/store";

export default function Todo() {
    const [text, setText] = useState("");
    const todos = useSelector((state) => state.todo.list);
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        
        dispatch(addTodo({ id: crypto.randomUUID(), text}));
        setText("");
    };

    return (
        <Container  maxWidth="sm"> 
            <Typography color="primary" variant="h4" sx={{ fontWeight: 700, mb: 2, mt: 2 }}>Які завдання на сьогодні потрібно виконати?</Typography>
            <form onSubmit={handleSubmit}>
                <Input color="prymary" value={text} onChange={(e) => setText(e.target.value)} placeholder="Введи завдання" />
                <Button type="submit">Add</Button>
            </form>
            <ul>
                {todos.map((t) => (
                    <li key={t._id} color="prymary">{t.text}</li>
                ))}
            </ul>
        </Container>
    );
}
