import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import DeleteIcon from "@mui/icons-material/Delete";
import { red } from "@mui/material/colors";

const AuthorCard = ({ author, deleteCallback }) => {

    const deleteHandle = () => {
        deleteCallback(author.id);
    };

    return (
        <Card>
            <CardHeader
                avatar={
                    <Avatar sx={{ bgcolor: red[500] }}>
                        {author.name[0]}
                    </Avatar>
                }
                action={
                    <IconButton color="error" onClick={deleteHandle}>
                        <DeleteIcon />
                    </IconButton>
                }
                title={author.name}
            />
        </Card>
    );
};

export default AuthorCard;
