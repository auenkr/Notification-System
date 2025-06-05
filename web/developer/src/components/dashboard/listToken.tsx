"use client";
import { useCallback, useEffect, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableRow, TableHeader } from "@/components/ui/table";

export function ListToken() {
    const [tokens, setTokens] = useState<Token[]>([]);
    const getListOfTokens = useCallback(async () => {
        const response = await fetch("/api/v1/token/1", {
            method: "GET"
        })
        const result = await response.json();
        return result;
    }, [])

    useEffect(() => {
        getListOfTokens().then((data) => setTokens(data.data));
    }, [getListOfTokens])
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[100px]">Token ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Token</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tokens.map((token) => (
                    <TableRow key={token.id}>
                        <TableCell>{token.id}</TableCell>
                        <TableCell>{token.name}</TableCell>
                        <TableCell>{token.token}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

interface Token {
    id: number;
    name: string;
    userId: number;
    token: string;
}