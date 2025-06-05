import { Router } from "express";
import { createTemplate, deleteTemplate, getTemplate, updateTemplate } from "../handler/template";

const route = Router();

// Read
route.get('/', getTemplate);

// Create
route.post('/', createTemplate);

// Update
route.put('/:id', updateTemplate);

// Delete
route.delete('/:id', deleteTemplate);


export {
    route as templateRoute
}