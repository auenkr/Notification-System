"use client";
import { useCallback } from "react";
import { Button } from "../ui/button";

export function CreateTokenBtn() {
    const createToken = useCallback(async () => {
        const response = await fetch("/api/v1/token", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: "Test Token",
                userId: 1
            })
        })
        const result = await response.json();
        console.log(result);
        return result;
    }, [])
    return (
        <Button onClick={createToken}>Create Token</Button>
    )
}