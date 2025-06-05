import { addSuppressionList, deleteSuppressionList, getSuppressionList, updateSuppressionList } from "@/handler/suppressionList";
import { Router } from "express";

const route = Router();

// Read
route.get('/', getSuppressionList);

// Create
route.post('/', addSuppressionList);

// Update
route.put('/:id', updateSuppressionList);

// Delete
route.delete('/:id', deleteSuppressionList);


export {
    route as suppressionListRoute
}