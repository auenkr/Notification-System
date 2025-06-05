import { Router } from "express";
import { addBlackList, deleteBlackList, getBlackList, updateBlackList } from "@/handler/blackList";

const route = Router();

// Read
route.get('/', getBlackList);

// Create
route.post('/', addBlackList);

// Update
route.put('/:id', updateBlackList);

// Delete
route.delete('/:id', deleteBlackList);


export {
    route as blackListRoute
}