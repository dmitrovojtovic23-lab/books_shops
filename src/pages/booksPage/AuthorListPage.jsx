import { useEffect, useState } from "react";
import { Grid, Box } from "@mui/material";
import AuthorCard from "./AuthorCard";
import AuthorCreateForm from "./AuthorCreateForm";
import authorsJson from "./authors.json";

const AuthorListPage = () => {
    const [authors, setAuthors] = useState([]);

    useEffect(() => {
        const localData = localStorage.getItem("authors");
        if (localData) {
            setAuthors(JSON.parse(localData));
        } else {
            setAuthors(authorsJson);
            localStorage.setItem("authors", JSON.stringify(authorsJson));
        }
    }, []);

    const addAuthor = (author) => {
        const id =
            authors.reduce((acc, a) => Math.max(acc, a.id), 0) + 1;

        const newAuthor = { id, ...author };
        const newList = [...authors, newAuthor];

        setAuthors(newList);
        localStorage.setItem("authors", JSON.stringify(newList));
    };

    const deleteAuthor = (id) => {
        const newList = authors.filter(a => a.id !== id);
        setAuthors(newList);
        localStorage.setItem("authors", JSON.stringify(newList));
    };

    return (
        <Box>
            <Grid container spacing={2} mx="100px" my="50px">
                {authors.map(a => (
                    <Grid size={3} key={a.id}>
                        <AuthorCard
                            author={a}
                            deleteCallback={deleteAuthor}
                        />
                    </Grid>
                ))}
            </Grid>

            <AuthorCreateForm createCallback={addAuthor} />
        </Box>
    );
};

export default AuthorListPage;
