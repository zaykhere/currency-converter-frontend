import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
    clearHistory,
    deleteHistory,
    getHistory,
} from "../services/history.service";

import EmptyHistory from "../components/history/EmptyHistory";
import HistoryCard from "../components/history/HistoryCard";
import SearchBox from "../components/history/SearchBox";

export default function History() {

    const [history, setHistory] =
        useState(getHistory());

    const [search, setSearch] =
        useState("");

    const filtered =
        useMemo(() => {

            const keyword =
                search.toLowerCase();

            return history.filter(
                (item) =>
                    item.from
                        .toLowerCase()
                        .includes(keyword) ||

                    item.to
                        .toLowerCase()
                        .includes(keyword)
            );

        }, [history, search]);

    function handleDelete(id: string) {

        deleteHistory(id);

        setHistory(getHistory());

        toast.success("Deleted");

    }

    function handleClear() {

        if (
            !confirm(
                "Clear entire history?"
            )
        ) {
            return;
        }

        clearHistory();

        setHistory([]);

        toast.success(
            "History cleared."
        );

    }

    if (!history.length) {

        return <EmptyHistory />;

    }

    return (
        <>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Conversion History
                </h2>

                <button
                    className="btn btn-danger"
                    onClick={handleClear}
                >
                    Clear History
                </button>

            </div>

            <SearchBox
                value={search}
                onChange={setSearch}
            />

            {filtered.map((item) => (

                <HistoryCard
                    key={item.id}
                    item={item}
                    onDelete={() =>
                        handleDelete(item.id)
                    }
                />

            ))}

        </>
    );
}