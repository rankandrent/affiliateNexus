"use client";

import { Trash2 } from "lucide-react";
import { deletePost } from "../actions";

export default function DeletePostButton({ id }: { id: string }) {
    const handleDelete = async () => {
        if (confirm("Are you sure you want to delete this post?")) {
            await deletePost(id);
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="p-2 text-slate-400 hover:text-red-600 transition-colors"
        >
            <Trash2 size={18} />
        </button>
    );
}
